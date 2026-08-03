# 🌙 Lunaria

Calendario y seguimiento del ciclo menstrual.
Proyecto de **Georgina Elena** · Matrícula **22-MISN-2-019**.

Aplicación web responsive (se usa como app móvil) para registrar el periodo,
predecir el próximo, y visualizar los días fértiles y la ovulación en un calendario.

## ✨ Funciones

- Marcar la fecha de inicio del periodo y su duración
- Predicción automática del **próximo periodo** según tu ciclo promedio
- Cálculo de **ventana fértil** y **día de ovulación**
- **Calendario** con colores: periodo, próximo periodo estimado, días fértiles y ovulación
- Panel con el **día del ciclo**, la fase actual y días para el próximo periodo
- Historial de registros y estadísticas (ciclo y duración promedio)
- 🔒 Enfoque en **privacidad**: los datos no se venden ni se comparten

## 🛠️ Tecnologías

| Capa | Tecnología | Por qué |
|------|-----------|---------|
| Backend | Node.js + Express | Ligero, rápido y estándar para APIs REST |
| Base de datos | PostgreSQL | Relacional, robusta y con soporte nativo en Railway |
| Frontend | HTML + CSS + JavaScript | Carga rápido en el móvil, sin frameworks pesados |
| Hosting | Railway | Despliegue automático desde GitHub |

> Modo inteligente: si detecta la variable `DATABASE_URL` (Railway) usa PostgreSQL;
> si no, guarda los registros en `data/periodos.json` para conservarlos entre reinicios.

Lunaria también funciona como **PWA**: desde un teléfono puede instalarse en la
pantalla de inicio y abrirse con apariencia de aplicación móvil.

## ▶️ Probar en tu computadora

```bash
npm install
npm start
```

Abre http://localhost:3000 · o simplemente haz doble clic en **`INICIAR-LUNARIA.bat`**.

## 🚀 Desplegar en Railway (paso a paso)

Para una explicación más detallada y actualizada, consulta
[`GUIA-GITHUB-RAILWAY.md`](GUIA-GITHUB-RAILWAY.md).

### 1. Subir a GitHub
```bash
git init
git add .
git commit -m "Primera version de Lunaria"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/lunaria.git
git push -u origin main
```

### 2. Desplegar
1. Entra a https://railway.app e inicia sesión con GitHub.
2. **New Project → Deploy from GitHub repo → `lunaria`**.
3. Railway detecta Node.js y lo despliega solo.

### 3. Base de datos
1. **+ New → Database → Add PostgreSQL**.
2. Railway genera la variable `DATABASE_URL` y la conecta a la app.
3. La app crea la tabla `periodos` automáticamente.

### 4. Dominio público
1. Servicio de la app → **Settings → Networking → Generate Domain**.
2. Obtienes una URL como `https://lunaria-production.up.railway.app`. ¡Lista! 🎉

## 📡 API

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/periodos` | Lista los registros |
| POST | `/api/periodos` | Registra un periodo (`fecha_inicio`, `duracion`) |
| DELETE | `/api/periodos/:id` | Elimina un registro |
| GET | `/api/health` | Estado del servidor |

## 📄 Licencia

MIT
