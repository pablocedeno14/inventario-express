
# Imagen base de Node.js
FROM node:22-alpine

# Directorio de trabajo
WORKDIR /app

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar dependencias de produccion
RUN npm ci --omit=dev

# Copiar codigo de la aplicacion
COPY src ./src

# Puerto utilizado por la aplicacion
EXPOSE 3000

# Iniciar aplicacion
CMD ["npm", "start"]
