
const express = require('express');

const app = express();

app.use(express.json());

// Productos simulados
const products = [
    {
        id: 1,
        name: 'Arroz',
        stock: 25
    },
    {
        id: 2,
        name: 'Aceite',
        stock: 10
    },
    {
        id: 3,
        name: 'Azucar',
        stock: 18
    }
];


// Página principal
app.get('/', (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Inventario Express</title>

        <style>
            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }

            body {
                font-family: 'Segoe UI', Arial, sans-serif;
                background: #f4f7fc;
                color: #172b4d;
            }

            header {
                background: #102544;
                color: white;
                padding: 20px 7%;
                display: flex;
                justify-content: space-between;
                align-items: center;
                flex-wrap: wrap;
                gap: 18px;
            }

            .logo {
                font-size: 25px;
                font-weight: 800;
                letter-spacing: -1px;
            }

            .logo span {
                color: #38a0ff;
            }

            nav {
                display: flex;
                gap: 30px;
            }

            nav a {
                color: #e5efff;
                text-decoration: none;
                font-weight: 600;
                transition: 0.2s;
            }

            nav a:hover {
                color: #38a0ff;
            }

            .status {
                background: #124d45;
                color: #75f0c1;
                padding: 10px 17px;
                border-radius: 30px;
                font-size: 13px;
                font-weight: 600;
            }

            .hero {
                padding: 85px 8%;
                min-height: 410px;
                background:
                    radial-gradient(circle at 85% 40%, #c4e2ff 0, transparent 35%),
                    linear-gradient(120deg, #eaf3ff, #d8eaff);
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 35px;
            }

            .hero-content {
                max-width: 650px;
            }

            .tag {
                color: #0874df;
                font-size: 13px;
                font-weight: 800;
                letter-spacing: 2px;
                margin-bottom: 18px;
            }

            .hero h1 {
                font-size: clamp(38px, 5vw, 64px);
                line-height: 1.1;
                margin-bottom: 20px;
                color: #102544;
            }

            .hero h1 span {
                color: #0874df;
            }

            .hero p {
                color: #50627b;
                font-size: 18px;
                line-height: 1.7;
                margin-bottom: 28px;
            }

            .buttons {
                display: flex;
                gap: 14px;
                flex-wrap: wrap;
            }

            .btn {
                display: inline-block;
                padding: 14px 24px;
                border-radius: 10px;
                text-decoration: none;
                font-weight: 700;
                transition: 0.2s;
            }

            .btn-primary {
                background: #0874df;
                color: white;
            }

            .btn-primary:hover {
                background: #0059b8;
                transform: translateY(-2px);
            }

            .btn-secondary {
                border: 2px solid #0874df;
                color: #0874df;
                background: white;
            }

            .btn-secondary:hover {
                background: #e5f1ff;
            }

            .hero-art {
                font-size: 145px;
                text-align: center;
                min-width: 230px;
                filter: drop-shadow(0 15px 15px #7da9d855);
            }

            .section {
                padding: 55px 8%;
            }

            .section-title {
                text-align: center;
                margin-bottom: 32px;
            }

            .section-title h2 {
                font-size: 28px;
                margin-bottom: 10px;
            }

            .section-title p {
                color: #75849a;
            }

            .cards {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 22px;
            }

            .card {
                background: white;
                border: 1px solid #e5ebf3;
                padding: 30px;
                border-radius: 16px;
                box-shadow: 0 5px 18px #18365b0d;
                transition: 0.2s;
            }

            .card:hover {
                transform: translateY(-5px);
                box-shadow: 0 12px 25px #18365b18;
            }

            .card-icon {
                font-size: 32px;
                margin-bottom: 15px;
            }

            .card h3 {
                margin-bottom: 10px;
                color: #17365e;
            }

            .card p {
                color: #75849a;
                line-height: 1.6;
                font-size: 14px;
            }

            footer {
                background: #102544;
                color: #d9e6f8;
                padding: 25px 8%;
                display: flex;
                justify-content: space-between;
                align-items: center;
                flex-wrap: wrap;
                gap: 15px;
                font-size: 13px;
            }

            @media (max-width: 750px) {
                header {
                    justify-content: center;
                    text-align: center;
                }

                nav {
                    gap: 15px;
                    flex-wrap: wrap;
                    justify-content: center;
                }

                .hero {
                    flex-direction: column;
                    text-align: center;
                    padding: 55px 7%;
                }

                .buttons {
                    justify-content: center;
                }

                .hero-art {
                    font-size: 100px;
                }

                .cards {
                    grid-template-columns: 1fr;
                }

                footer {
                    justify-content: center;
                    text-align: center;
                }
            }
        </style>
    </head>

    <body>

        <header>
            <div class="logo">📦 Inventario <span>Express</span></div>

            <nav>
                <a href="/">Inicio</a>
                <a href="/products">Productos</a>
                <a href="/health">Estado</a>
            </nav>

            <div class="status">● Sistema en línea</div>
        </header>

        <section class="hero">
            <div class="hero-content">
                <div class="tag">GESTIÓN INTELIGENTE DE INVENTARIO • CI/CD ACTIVO</div>

                <h1>Inventario <span>Express</span></h1>

                <p>
                    Administra y consulta tus productos de manera
                    sencilla. Una solución rápida y confiable
                    para mantener tu inventario organizado.
                    Versión de prueba: despliegue automático CI/CD con GitHub Actions.
                </p>

                <div class="buttons">
                    <a href="/products" class="btn btn-primary">
                        📦 Ver productos →
                    </a>

                    <a href="/health" class="btn btn-secondary">
                        ♥ Ver estado
                    </a>
                </div>
            </div>

            <div class="hero-art">📦</div>
        </section>

        <section class="section">
            <div class="section-title">
                <h2>Una gestión más sencilla</h2>
                <p>Herramientas para consultar tu inventario.</p>
            </div>

            <div class="cards">
                <div class="card">
                    <div class="card-icon">⚡</div>
                    <h3>Rendimiento</h3>
                    <p>
                        Consulta la información del sistema
                        de forma rápida y sencilla.
                    </p>
                </div>

                <div class="card">
                    <div class="card-icon">🛡️</div>
                    <h3>Confiabilidad</h3>
                    <p>
                        Comprueba el estado de funcionamiento
                        mediante nuestro servicio de verificación.
                    </p>
                </div>

                <div class="card">
                    <div class="card-icon">📊</div>
                    <h3>Control</h3>
                    <p>
                        Visualiza los productos disponibles
                        y sus respectivas existencias.
                    </p>
                </div>
            </div>
        </section>

        <footer>
            <div>📦 <strong>Inventario Express</strong></div>
            <div>● Sistema de inventario activo</div>
            <div>© 2026 Inventario Express</div>
        </footer>

    </body>
    </html>
    `);
});


// Comprobar el estado del sistema
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'ok',
        message: 'Sistema de inventario activo'
    });
});

// Consultar productos
app.get('/products', (req, res) => {
    res.status(200).json(products);
});

// Exportar la aplicación para las pruebas
module.exports = app;

// Iniciar servidor
if (require.main === module) {
    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {
        console.log(`Servidor iniciado en el puerto ${PORT}`);
    });
}
