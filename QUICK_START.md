# QUICK START GUIDE - E-Commerce Frontend CI/CD
## Get Your Project Running in 15 Minutes

---

## 📋 What You'll Need
- [ ] Computer with at least 4GB RAM
- [ ] Ubuntu/Linux system (or WSL2 on Windows)
- [ ] Internet connection
- [ ] Text editor (VS Code recommended)
- [ ] GitHub account (free)
- [ ] Docker Hub account (free)

---

## 🚀 Part 1: Setup Your Environment (5 minutes)

### Step 1: Install Docker
```bash
# Download and install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Add yourself to docker group (to avoid sudo)
sudo usermod -aG docker $USER

# Log out and back in, then test
docker --version
docker run hello-world
```

### Step 2: Install K3s (Lightweight Kubernetes)
```bash
# Install K3s
curl -sfL https://get.k3s.io | sh -

# Wait 30 seconds, then check
sudo k3s kubectl get nodes

# Setup kubectl alias (makes commands easier)
mkdir -p ~/.kube
sudo cp /etc/rancher/k3s/k3s.yaml ~/.kube/config
sudo chown $USER ~/.kube/config

# Test it
kubectl get nodes
```

✅ **Environment Setup Complete!**

---

## 🏗️ Part 2: Deploy Your First App (5 minutes)

### Step 1: Get the Project Files
```bash
# Clone or copy your project files
cd ~/Desktop
# Assume files are in React_E-Commerce-main folder

# Copy the DevOps files we created
cp Dockerfile ~/Desktop/React_E-Commerce-main/
cp nginx.conf ~/Desktop/React_E-Commerce-main/
cp -r k8s ~/Desktop/React_E-Commerce-main/
cp deploy.sh ~/Desktop/React_E-Commerce-main/

cd ~/Desktop/React_E-Commerce-main
```

### Step 2: Build Your Docker Image
```bash
# Build the image (this takes 2-3 minutes)
docker build -t ecommerce-frontend:v1.0.0 .

# Check the image size (should be ~45MB)
docker images ecommerce-frontend:v1.0.0

# Test it locally
docker run -d -p 8080:80 --name test-app ecommerce-frontend:v1.0.0

# Open browser: http://localhost:8080
# You should see your e-commerce app!

# Stop the test
docker stop test-app
docker rm test-app
```

### Step 3: Deploy to Kubernetes
```bash
# Update the image name in deployment files
sed -i 's|yourusername/ecommerce-frontend|ecommerce-frontend|g' k8s/deployment-blue.yaml
sed -i 's|:v1.0.0|:v1.0.0|g' k8s/deployment-blue.yaml

# Deploy blue version
kubectl apply -f k8s/deployment-blue.yaml

# Create service
kubectl apply -f k8s/service.yaml

# Wait for pods to be ready (20-30 seconds)
kubectl get pods -l app=ecommerce -w
# Press Ctrl+C when all pods show "Running" and "1/1"

# Check everything is working
kubectl get all -l app=ecommerce
```

✅ **App Deployed to Kubernetes!**

---

## 🌐 Part 3: Access Your App (2 minutes)

### Option 1: Via NodePort (Easiest)
```bash
# Your app is now accessible at:
# http://localhost:30080
# or
# http://<your-ip>:30080

# Find your IP
hostname -I | awk '{print $1}'
```

### Option 2: Via Port Forward (For Testing)
```bash
# Forward traffic from your computer to a pod
kubectl port-forward service/ecommerce-service 8080:80

# Access at: http://localhost:8080
# Press Ctrl+C to stop
```

✅ **App is Live!**

---

## 🔄 Part 4: Blue/Green Deployment (3 minutes)

### Deploy Green Version
```bash
# Update green deployment image
sed -i 's|yourusername/ecommerce-frontend|ecommerce-frontend|g' k8s/deployment-green.yaml

# Deploy green version
kubectl apply -f k8s/deployment-green.yaml

# Wait for green pods
kubectl get pods -l version=green -w
# Wait until all show "Running"
```

### Test Green Before Switching
```bash
# Test green version on different port
kubectl port-forward deployment/ecommerce-green 8081:80 &

# Open: http://localhost:8081
# Verify it works

# Stop port forward
pkill -f "port-forward deployment/ecommerce-green"
```

### Switch Traffic to Green
```bash
# This is the magic moment - instant switch!
kubectl patch service ecommerce-service -p '{"spec":{"selector":{"version":"green"}}}'

# Verify the switch
kubectl describe service ecommerce-service | grep version

# Check your app at http://localhost:30080
# It's now serving from green!
```

### Rollback to Blue (If Needed)
```bash
# Instant rollback
kubectl patch service ecommerce-service -p '{"spec":{"selector":{"version":"blue"}}}'

# That's it! Back to blue in <2 seconds
```

✅ **Blue/Green Deployment Complete!**

---

## 📊 Verification Checklist

Run these commands to verify everything:

```bash
# 1. Check Docker
docker images | grep ecommerce
# Should show: ecommerce-frontend with size ~45MB

# 2. Check Kubernetes
kubectl get deployments
# Should show: ecommerce-blue and ecommerce-green

kubectl get pods
# Should show: 3 blue pods + 3 green pods

kubectl get services
# Should show: ecommerce-service and ecommerce-nodeport

# 3. Test application
curl http://localhost:30080/health
# Should return: healthy

# 4. Check which version is active
kubectl get service ecommerce-service -o jsonpath='{.spec.selector.version}'
# Should return: blue or green
```

---

## 🎯 What to Show Your Instructor

### Deliverable 1: Docker Image
```bash
# Show optimized image
docker images ecommerce-frontend:v1.0.0
# Screenshot this - shows ~45MB size
```

### Deliverable 2: Kubernetes Running
```bash
# Show all resources
kubectl get all -l app=ecommerce
# Screenshot this
```

### Deliverable 3: App Working
```bash
# Open browser to http://localhost:30080
# Screenshot the working app
```

### Deliverable 4: Blue/Green Switch
```bash
# Show current version
kubectl get service ecommerce-service -o yaml | grep version

# Switch to other version
kubectl patch service ecommerce-service -p '{"spec":{"selector":{"version":"green"}}}'

# Show new version
kubectl get service ecommerce-service -o yaml | grep version
# Screenshot before and after
```

### Deliverable 5: Zero Downtime Proof
```bash
# In one terminal, continuously test
while true; do curl -s http://localhost:30080/health || echo "DOWN"; sleep 0.5; done

# In another terminal, switch versions
kubectl patch service ecommerce-service -p '{"spec":{"selector":{"version":"green"}}}'

# Screenshot showing no "DOWN" messages during switch
```

---

## 🐛 Common Issues & Fixes

### Issue 1: "Permission denied" when using docker
```bash
# Solution: Add yourself to docker group
sudo usermod -aG docker $USER
# Then log out and log back in
```

### Issue 2: Pods stuck in "Pending"
```bash
# Check what's wrong
kubectl describe pod <pod-name>

# Usually means not enough resources
# Solution: Scale down replicas
kubectl scale deployment/ecommerce-blue --replicas=1
```

### Issue 3: "Connection refused" to localhost:30080
```bash
# Check service
kubectl get services

# If NodePort not showing, reapply
kubectl apply -f k8s/service.yaml

# Check if pods are ready
kubectl get pods -l app=ecommerce
```

### Issue 4: Image build fails
```bash
# Make sure you're in the right directory
pwd
# Should show: .../React_E-Commerce-main

# Make sure Dockerfile exists
ls -la Dockerfile

# Try building again with --no-cache
docker build --no-cache -t ecommerce-frontend:v1.0.0 .
```

---

## 📚 Next Steps

Now that you have it working:

1. **Customize the app**:
   - Change something in `src/`
   - Rebuild: `docker build -t ecommerce-frontend:v1.0.1 .`
   - Update deployment with new tag
   - Practice blue/green deployment

2. **Set up CI/CD**:
   - Push code to GitHub
   - Add GitHub secrets for Docker Hub
   - Watch automatic deployment

3. **Add monitoring**:
   - Try `kubectl top pods`
   - Check logs: `kubectl logs <pod-name>`

4. **Practice rollback**:
   - Switch between blue and green multiple times
   - Time how long rollback takes (should be <2 seconds)

---

## 🆘 Need Help?

### Check logs
```bash
# Pod logs
kubectl logs <pod-name>

# All events
kubectl get events --sort-by='.lastTimestamp'

# Describe resource
kubectl describe pod <pod-name>
```

### Restart everything
```bash
# Delete everything
kubectl delete -f k8s/

# Wait 10 seconds

# Redeploy
kubectl apply -f k8s/deployment-blue.yaml
kubectl apply -f k8s/service.yaml
```

### Complete reset
```bash
# Remove all Kubernetes resources
kubectl delete all --all

# Rebuild Docker image
docker build -t ecommerce-frontend:v1.0.0 .

# Start from Part 2, Step 3
```

---

## ✅ Success Criteria

You're ready to present if you can:
- [ ] Show Docker image ~45MB (not 250MB)
- [ ] Show 3 pods running in Kubernetes
- [ ] Access app via http://localhost:30080
- [ ] Switch between blue and green
- [ ] Prove zero downtime during switch
- [ ] Explain the blue/green pattern

---

## 🎓 Grading Checklist

Make sure you have:
- [ ] Optimized Dockerfile (multi-stage)
- [ ] Working K8s manifests (deployment, service, ingress)
- [ ] Screenshots of working deployment
- [ ] Blue/Green switch demonstration
- [ ] Zero-downtime proof
- [ ] Project report (already provided)

---

**Time to Complete**: 15-20 minutes  
**Difficulty**: Beginner-friendly  
**Support**: Check README.md and PROJECT_REPORT.md for details

Good luck! 🚀
