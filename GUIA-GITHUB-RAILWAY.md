# Guía de entrega: GitHub + Railway

Esta guía deja Lunaria publicada desde cero. Está escrita para seguirla durante
la clase o usarla como recordatorio antes de la presentación.

## 1. Comprobar el proyecto local

1. Abre la carpeta `lunaria`.
2. Ejecuta `npm install`.
3. Ejecuta `npm start`.
4. Visita `http://localhost:3000` y registra un periodo de prueba.
5. Comprueba `http://localhost:3000/api/health`.

## 2. Subir el proyecto a GitHub

Inicia sesión en GitHub y crea un repositorio vacío llamado `lunaria`. No
marques la opción de crear README porque el proyecto ya contiene uno.

En una terminal abierta dentro de la carpeta ejecuta:

```bash
git init
git add .
git commit -m "Primera versión de Lunaria"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/lunaria.git
git push -u origin main
```

Sustituye `TU-USUARIO` por el usuario real de Georgina. Antes de subir, confirma
que `node_modules`, `.env` y `data` no aparecen entre los archivos preparados;
contienen dependencias, secretos o datos privados y están excluidos mediante
`.gitignore`.

## 3. Vincular GitHub con Railway

1. Entra en [Railway](https://railway.com/) con la cuenta de GitHub.
2. Selecciona **New Project → Deploy from GitHub Repo**.
3. Autoriza el acceso al repositorio si Railway lo solicita.
4. Elige `lunaria` y pulsa **Deploy Now**.
5. Railway detectará `package.json` y ejecutará `npm start`.

Los cambios que se suban posteriormente a la rama principal generarán nuevos
despliegues automáticamente.

## 4. Agregar PostgreSQL

1. En el lienzo del proyecto pulsa **+ New → Database → Add PostgreSQL**.
2. Abre el servicio de la aplicación y entra en **Variables**.
3. Agrega una referencia llamada `DATABASE_URL` con el valor
   `${{Postgres.DATABASE_URL}}` si Railway no la propone automáticamente.
4. Aplica los cambios y vuelve a desplegar.
5. Revisa los logs. Debe aparecer `Almacenamiento: PostgreSQL`.

Lunaria crea automáticamente la tabla `periodos` cuando inicia.

## 5. Generar la dirección pública

1. Abre el servicio de Lunaria, no el servicio PostgreSQL.
2. Ve a **Settings → Networking**.
3. Pulsa **Generate Domain**.
4. Abre la dirección `*.up.railway.app` y prueba guardar y eliminar un registro.
5. Guarda esa dirección y la del repositorio para incluirlas en la presentación.

## 6. Lista de comprobación para la clase

- El repositorio abre correctamente en GitHub.
- La web pública carga desde un teléfono.
- `/api/health` responde con `{"ok":true,"modo":"PostgreSQL"}`.
- Un registro continúa disponible después de recargar la página.
- La presentación contiene capturas y los enlaces finales.
- Georgina puede explicar el recorrido: interfaz → API → base de datos.

## Fuentes oficiales consultadas

- GitHub Docs: https://docs.github.com/en/desktop/adding-and-cloning-repositories/adding-an-existing-project-to-github-using-github-desktop
- Railway Quick Start: https://docs.railway.com/quick-start
- Railway PostgreSQL: https://docs.railway.com/databases/postgresql
- Railway Variables: https://docs.railway.com/variables

