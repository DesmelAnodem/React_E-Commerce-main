# Blue vs Green Version Features

## BLUE Version (v1.0.0-blue)
- Standard e-commerce functionality
- Purple/blue gradient version banner
- Classic product browsing experience

## GREEN Version (v1.0.0-green)
✨ **NEW FEATURES:**

1. **Quick View Modal**
   - Click "👁️ Quick View" on any product
   - See product details without leaving the page
   - Beautiful animated modal with:
     - Large product image
     - Price and rating
     - Category information
     - Full description
     - Add to Cart button

2. **Enhanced Version Banner**
   - Green gradient design
   - Shows "✨ Quick View Enabled" badge
   - Pulsing animation to indicate new features

3. **Feature Announcement Banner**
   - Displays at top of home page
   - Informs users about new Quick View capability
   - Smooth slide-down animation

## How to Test

### Deploy Blue Version:
```bash
kubectl patch service ecommerce-service -p '{"spec":{"selector":{"version":"blue"}}}'
```

### Deploy Green Version:
```bash
# Import green image
docker save ecommerce-frontend:v1.0.0-green | sudo k3s ctr images import -

# Update deployment
kubectl apply -f k8s/deployment-green.yaml

# Switch traffic
kubectl patch service ecommerce-service -p '{"spec":{"selector":{"version":"green"}}}'
```

Access http://localhost:30080 and see the difference!
