# Rollback automático con health checks
#!/bin/bash

# Función de rollback
rollback() {
  echo "🚨 Iniciando rollback..."

  # Cambiar tráfico de vuelta a versión anterior
  kubectl set image deployment/my-app app=my-app:v1

  # Esperar a que se despliegue
  kubectl rollout status deployment/my-app

  echo "✅ Rollback completado"
  exit 1
}

# Health check después de deployment
echo "⏳ Verificando health después de deployment..."

# Esperar a que los pods estén ready
kubectl wait --for=condition=available --timeout=300s deployment/my-app

# Verificar endpoint de health
if curl -f http://my-app.com/health; then
  echo "✅ Deployment exitoso"
else
  echo "❌ Health check falló"
  rollback
fi