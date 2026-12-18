import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const DEMO_URL = 'https://valhallastore.vercel.app/demo';
const WHATSAPP_NUMBER = '5491159781434'; // Reemplazá por tu número con código de país (sin + ni espacios)
const WHATSAPP_MESSAGE = encodeURIComponent(
    'Hola! Quiero activar mi tienda en Valhalla Store y probar la demo.'
);

export default function ValhallaLanding() {
    const [copiado, setCopiado] = useState(false);

    const demoShareUrl = DEMO_URL;

    const copiarLinkDemo = async () => {
        try {
            await navigator.clipboard.writeText(demoShareUrl);
            setCopiado(true);
            setTimeout(() => setCopiado(false), 2500);
        } catch {
            const input = document.createElement('input');
            input.value = demoShareUrl;
            document.body.appendChild(input);
            input.select();
            document.execCommand('copy');
            document.body.removeChild(input);
            setCopiado(true);
            setTimeout(() => setCopiado(false), 2500);
        }
    };

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

    const pasos = [
        {
            num: '01',
            icono: 'bx-store-alt',
            titulo: 'Cargás tu catálogo',
            desc: 'Subís tus productos con fotos, categorías, precios y stock real (por talle o variante) en minutos.',
        },
        {
            num: '02',
            icono: 'bx-share-alt',
            titulo: 'Compartís tu link',
            desc: 'Ponés el enlace de tu tienda en Instagram, estado de WhatsApp o se lo pasás directo a tus clientes.',
        },
        {
            num: '03',
            icono: 'bx-cart-alt',
            titulo: 'Te llega el pedido listo',
            desc: 'El cliente elige lo que quiere y te envía el resumen armado directo a tu WhatsApp, sin audios eternos.',
        },
        {
            num: '04',
            icono: 'bx-check-shield',
            titulo: 'Stock actualizado solo',
            desc: 'Al confirmar la venta se descuenta el stock automáticamente para no vender algo que ya no tenés.',
        },
    ];

    const beneficios = [
        {
            icono: 'bx-bolt-circle',
            titulo: 'Ofertas relámpago y Outlet',
            desc: 'Activá precios promocionales con contador para liquidar mercadería rápido.',
        },
        {
            icono: 'bx-mobile-alt',
            titulo: '100% pensado para el celular',
            desc: 'Administrás stock, precios y pedidos desde tu teléfono estés en el local o afuera.',
        },
        {
            icono: 'bx-wallet',
            titulo: 'Sin comisiones por venta',
            desc: 'Pagás un abono fijo mensual en ARS. Todo lo que vendés queda 100% para tu negocio.',
        },
        {
            icono: 'bx-credit-card',
            titulo: 'Débito automático con TC',
            desc: 'Suscripción simple con tarjeta de crédito en pesos argentinos, sin andar persiguiendo vencimientos.',
        },
    ];

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
            {/* NAVBAR */}
            <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
                    <Link to="/" className="flex items-center gap-2 text-lg font-extrabold tracking-tight">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 text-slate-950">
                            <i className="bx bx-shield-quarter text-2xl" />
                        </span>
                        <span>
                            Valhalla <span className="text-emerald-400">Store</span>
                        </span>
                    </Link>

                    <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
                        <a href="#como-se-usa" className="hover:text-emerald-400 transition">Cómo se usa</a>
                        <a href="#demo" className="hover:text-emerald-400 transition">Ver Demo</a>
                        <a href="#precios" className="hover:text-emerald-400 transition">Precios</a>
                    </nav>

                    <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-bold text-slate-950 hover:bg-emerald-400 transition"
                    >
                        <i className="bx bxl-whatsapp text-lg" />
                        <span>Quiero mi tienda</span>
                    </a>
                </div>
            </header>

            {/* HERO */}
            <section className="relative overflow-hidden border-b border-slate-800/60">
                <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 text-center">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-300 mb-6">
                        <i className="bx bx-rocket text-base" />
                        Plataforma de catálogos y pedidos para comercios
                    </span>

                    <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl leading-tight">
                        Dejá de perder ventas por{' '}
                        <span className="text-emerald-400">stock desactualizado</span> y papelitos
                    </h1>

                    <p className="mx-auto mt-5 max-w-2xl text-base text-slate-300 sm:text-lg">
                        Organizá tu catálogo, controlá tu stock en tiempo real y recibí los pedidos listos por
                        WhatsApp. Fácil para vos, rápido para tus clientes.
                    </p>

                    <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                        <a
                            href={DEMO_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-base font-bold text-slate-950 shadow-lg shadow-emerald-500/20 hover:bg-emerald-400 transition"
                        >
                            <i className="bx bx-play-circle text-2xl" />
                            Probar Tienda Demo
                        </a>

                        <a
                            href="#como-se-usa"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-6 py-3.5 text-base font-semibold text-slate-200 hover:border-slate-500 transition"
                        >
                            <i className="bx bx-down-arrow-circle text-xl" />
                            Ver cómo funciona
                        </a>
                    </div>
                </div>
            </section>

            {/* CÓMO SE USA */}
            <section id="como-se-usa" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-extrabold sm:text-4xl">¿Cómo se usa Valhalla Store?</h2>
                    <p className="mt-3 text-slate-400">En 4 pasos simples tenés tu negocio vendiendo online.</p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {pasos.map((paso) => (
                        <div
                            key={paso.num}
                            className="relative rounded-2xl border border-slate-800 bg-slate-900/70 p-6 hover:border-emerald-500/40 transition"
                        >
                            <div className="mb-4 flex items-center justify-between">
                                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                                    <i className={`bx ${paso.icono} text-2xl`} />
                                </span>
                                <span className="text-2xl font-black text-slate-700">{paso.num}</span>
                            </div>
                            <h3 className="text-lg font-bold mb-2">{paso.titulo}</h3>
                            <p className="text-sm text-slate-400 leading-relaxed">{paso.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* BENEFICIOS */}
            <section className="border-y border-slate-800/60 bg-slate-900/40">
                <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {beneficios.map((b) => (
                            <div key={b.titulo} className="flex flex-col gap-2">
                                <i className={`bx ${b.icono} text-3xl text-emerald-400`} />
                                <h3 className="text-base font-bold">{b.titulo}</h3>
                                <p className="text-sm text-slate-400">{b.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* BLOQUE DEMO (PARA CLIENTES Y VENDEDORES) */}
            <section id="demo" className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
                <div className="rounded-3xl border border-emerald-500/30 bg-linear-to-br from-slate-900 via-slate-900 to-emerald-950/40 p-6 sm:p-10 text-center">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300 mb-4">
                        <i className="bx bx-show text-base" />
                        ACCESO A LA TIENDA DEMO
                    </span>

                    <h2 className="text-2xl sm:text-3xl font-extrabold">
                        Mirá cómo ven tus clientes la tienda
                    </h2>
                    <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
                        Abrí la demo desde tu celular o copiala para compartirla al instante por WhatsApp con un
                        comercio.
                    </p>

                    <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 rounded-2xl border border-slate-700 bg-slate-950 p-2 max-w-xl mx-auto">
                        <div className="flex-1 truncate px-3 py-2 text-left text-sm text-slate-300 font-mono">
                            {demoShareUrl}
                        </div>
                        <button
                            type="button"
                            onClick={copiarLinkDemo}
                            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700 transition cursor-pointer"
                        >
                            <i className={`bx ${copiado ? 'bx-check text-emerald-400' : 'bx-copy'} text-lg`} />
                            {copiado ? '¡Copiado!' : 'Copiar link'}
                        </button>
                    </div>

                    <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                        <a
                            href={DEMO_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-400 transition"
                        >
                            <i className="bx bx-link-external text-lg" />
                            Abrir Tienda Demo
                        </a>
                    </div>
                </div>
            </section>

            {/* PRECIOS */}
            <section id="precios" className="mx-auto max-w-4xl px-4 pb-20 sm:px-6">
                <div className="text-center mb-10">
                    <h2 className="text-3xl font-extrabold sm:text-4xl">Planes simples y transparentes</h2>
                    <p className="mt-2 text-slate-400">
                        Todos los precios expresados en ARS. Sin letra chica ni comisiones por venta.
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-4 py-1.5 text-xs font-semibold text-slate-200">
                        <i className="bx bx-credit-card text-emerald-400 text-base" />
                        Pago por débito automático con tarjeta de crédito (TC)
                    </span>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    <div className="rounded-2xl border border-emerald-500/50 bg-slate-900 p-8 flex flex-col justify-between">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                                Para empezar
                            </span>
                            <h3 className="mt-2 text-2xl font-extrabold">Activación + 1.er mes</h3>
                            <p className="mt-4 flex items-baseline gap-1.5">
                                <span className="text-4xl font-black text-white">ARS $100.000</span>
                                <span className="text-sm text-slate-400">pago único inicial</span>
                            </p>
                            <ul className="mt-6 space-y-2.5 text-sm text-slate-300">
                                <li className="flex items-center gap-2">
                                    <i className="bx bx-check text-emerald-400 text-lg" /> Alta y configuración de tu tienda
                                </li>
                                <li className="flex items-center gap-2">
                                    <i className="bx bx-check text-emerald-400 text-lg" /> Primer mes completo incluido
                                </li>
                                <li className="flex items-center gap-2">
                                    <i className="bx bx-check text-emerald-400 text-lg" /> Catálogo, stock y pedidos por WhatsApp
                                </li>
                                <li className="flex items-center gap-2">
                                    <i className="bx bx-credit-card text-emerald-400 text-lg" /> Adhesión a débito automático con TC
                                </li>
                            </ul>
                        </div>

                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-400 transition"
                        >
                            <i className="bx bxl-whatsapp text-xl" />
                            Pedir activación ahora
                        </a>
                    </div>

                    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-8 flex flex-col justify-between">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                                Desde el 2.º mes
                            </span>
                            <h3 className="mt-2 text-2xl font-extrabold">Abono mensual</h3>
                            <p className="mt-4 flex items-baseline gap-1.5">
                                <span className="text-4xl font-black text-white">ARS $50.000</span>
                                <span className="text-sm text-slate-400">/ mes</span>
                            </p>
                            <ul className="mt-6 space-y-2.5 text-sm text-slate-300">
                                <li className="flex items-center gap-2">
                                    <i className="bx bx-check text-emerald-400 text-lg" /> Tienda online activa 24/7
                                </li>
                                <li className="flex items-center gap-2">
                                    <i className="bx bx-check text-emerald-400 text-lg" /> Productos y pedidos ilimitados
                                </li>
                                <li className="flex items-center gap-2">
                                    <i className="bx bx-check text-emerald-400 text-lg" /> Actualizaciones y soporte
                                </li>
                                <li className="flex items-center gap-2">
                                    <i className="bx bx-credit-card text-emerald-400 text-lg" /> Débito automático mensual con TC
                                </li>
                            </ul>
                        </div>

                        <a
                            href={DEMO_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 hover:border-emerald-500/50 transition"
                        >
                            <i className="bx bx-store text-lg" />
                            Ver tienda de ejemplo
                        </a>
                    </div>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="border-t border-slate-800/80 py-8 text-center text-sm text-slate-500">
                © {new Date().getFullYear()} Valhalla Store. Todos los derechos reservados.
            </footer>
        </div>
    );
}
