#!/bin/bash
# Blue/Green Deployment Script for E-Commerce Frontend
# Designed for Cameroon context - handles intermittent connectivity

set -e  # Exit on error

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Configuration
NAMESPACE=${NAMESPACE:-default}
APP_NAME="ecommerce"
CURRENT_VERSION=""
NEW_VERSION=""

# Function to print colored output
print_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Function to get current active version
get_current_version() {
    CURRENT_VERSION=$(kubectl get service ecommerce-service -n $NAMESPACE -o jsonpath='{.spec.selector.version}' 2>/dev/null || echo "none")
    print_info "Current active version: $CURRENT_VERSION"
}

# Function to determine new version
determine_new_version() {
    if [ "$CURRENT_VERSION" == "blue" ]; then
        NEW_VERSION="green"
    else
        NEW_VERSION="blue"
    fi
    print_info "Target deployment version: $NEW_VERSION"
}

# Function to deploy new version
deploy_new_version() {
    print_info "Deploying $NEW_VERSION version..."
    
    # Apply the deployment
    kubectl apply -f k8s/deployment-${NEW_VERSION}.yaml -n $NAMESPACE
    
    # Wait for deployment to be ready (with timeout for slow connections)
    print_info "Waiting for $NEW_VERSION deployment to be ready (this may take time)..."
    kubectl wait --for=condition=available --timeout=300s deployment/ecommerce-${NEW_VERSION} -n $NAMESPACE
    
    print_success "$NEW_VERSION deployment is ready!"
}

# Function to run smoke tests
run_smoke_tests() {
    print_info "Running smoke tests on $NEW_VERSION..."
    
    # Get a pod from the new deployment
    POD=$(kubectl get pods -n $NAMESPACE -l app=ecommerce,version=$NEW_VERSION -o jsonpath='{.items[0].metadata.name}')
    
    # Port forward to test (background process)
    kubectl port-forward -n $NAMESPACE $POD 8080:80 &
    PF_PID=$!
    sleep 3
    
    # Test health endpoint
    if curl -s http://localhost:8080/health | grep -q "healthy"; then
        print_success "Health check passed!"
        TESTS_PASSED=true
    else
        print_error "Health check failed!"
        TESTS_PASSED=false
    fi
    
    # Kill port-forward
    kill $PF_PID 2>/dev/null || true
    
    if [ "$TESTS_PASSED" = false ]; then
        print_error "Smoke tests failed. Aborting deployment."
        exit 1
    fi
}

# Function to switch traffic
switch_traffic() {
    print_info "Switching traffic to $NEW_VERSION..."
    
    # Update service selector
    kubectl patch service ecommerce-service -n $NAMESPACE -p "{\"spec\":{\"selector\":{\"version\":\"$NEW_VERSION\"}}}"
    
    print_success "Traffic switched to $NEW_VERSION!"
}

# Function to cleanup old version
cleanup_old_version() {
    if [ "$CURRENT_VERSION" != "none" ]; then
        read -p "Do you want to scale down the $CURRENT_VERSION deployment? (y/n) " -n 1 -r
        echo
        if [[ $REPLY =~ ^[Yy]$ ]]; then
            print_info "Scaling down $CURRENT_VERSION deployment..."
            kubectl scale deployment/ecommerce-${CURRENT_VERSION} --replicas=0 -n $NAMESPACE
            print_success "$CURRENT_VERSION deployment scaled down."
        else
            print_info "Keeping $CURRENT_VERSION deployment active for quick rollback."
        fi
    fi
}

# Function to rollback
rollback() {
    print_error "Rolling back to $CURRENT_VERSION..."
    kubectl patch service ecommerce-service -n $NAMESPACE -p "{\"spec\":{\"selector\":{\"version\":\"$CURRENT_VERSION\"}}}"
    print_success "Rolled back to $CURRENT_VERSION!"
}

# Main deployment flow
main() {
    print_info "Starting Blue/Green Deployment for E-Commerce Frontend"
    print_info "================================================"
    
    # Get current state
    get_current_version
    determine_new_version
    
    # Deploy new version
    deploy_new_version
    
    # Run tests
    run_smoke_tests
    
    # Switch traffic
    switch_traffic
    
    # Cleanup
    cleanup_old_version
    
    print_success "================================================"
    print_success "Deployment completed successfully!"
    print_info "Active version: $NEW_VERSION"
    print_info "Access the application:"
    print_info "  - NodePort: http://localhost:30080"
    print_info "  - Via Ingress: http://ecommerce.local"
}

# Handle interrupts
trap 'print_error "Deployment interrupted!"; exit 1' INT TERM

# Run main function
main
