import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, AlertCircle, Mail, User, Phone, Building2, MessageSquare } from 'lucide-react';
import { Turnstile } from '@marsidev/react-turnstile';

export const ContactForm = ({ onSuccess }: { onSuccess?: () => void }) => {
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
    const [token, setToken] = useState<string | null>(null);
    const formRef = useRef<HTMLFormElement>(null);

    const WEB3FORMS_ACCESS_KEY = "YOUR_WEB3FORMS_ACCESS_KEY_HERE";
    const TURNSTILE_SITE_KEY = "0x4AAAAAACjBG7evs2Ghy6wo";

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!token) {
            alert('Por favor, completa la verificación de seguridad (Captcha).');
            return;
        }

        setStatus('submitting');
        const formData = new FormData(e.currentTarget);

        formData.append("access_key", WEB3FORMS_ACCESS_KEY);
        formData.append("cf-turnstile-response", token);
        formData.append("subject", "Nuevo Mensaje Institucional desde XpertPharma Website");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                setStatus('success');
                formRef.current?.reset();
                setToken(null);
                if (onSuccess) {
                    setTimeout(onSuccess, 3000); // Trigger generic success callback if provided
                }
            } else {
                console.error("Web3Forms error:", data);
                setStatus('error');
            }
        } catch (error) {
            console.error("Fetch error:", error);
            setStatus('error');
        }
    };

    if (status === 'success') {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-12 space-y-6"
            >
                <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center">
                    <CheckCircle2 size={40} className="text-accent" />
                </div>
                <h3 className="text-2xl font-bold text-white">¡Mensaje Enviado!</h3>
                <p className="text-white/60">Hemos recibido tu consulta exitosamente. Te contactaremos muy pronto.</p>
                <button
                    onClick={() => setStatus('idle')}
                    className="mt-4 px-6 py-2 rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors text-sm"
                >
                    Enviar otro mensaje
                </button>
            </motion.div>
        );
    }

    return (
        <form ref={formRef} onSubmit={handleSubmit} className="space-y-6 text-left">
            {/* Motivo de Contacto (Radios) */}
            <div className="space-y-3">
                <h3 className="text-white font-bold text-lg">¿Por qué te contactas con nosotros?</h3>
                <div className="flex flex-col sm:flex-row gap-4">
                    {["Consultas generales", "Servicios", "Publicidad"].map(motivo => (
                        <label key={motivo} className="flex items-center gap-2 cursor-pointer group">
                            <input type="radio" name="motivo-contacto" value={motivo} defaultChecked={motivo === "Consultas generales"} className="text-accent focus:ring-accent bg-transparent border-white/30" />
                            <span className="text-sm text-white/70 group-hover:text-white transition-colors">{motivo}</span>
                        </label>
                    ))}
                </div>
            </div>

            <p className="text-accent text-sm font-bold">Los campos marcados con * son obligatorios.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Tipo de Usuario */}
                <div className="space-y-2">
                    <label className="text-sm text-white/70">Soy un/una *</label>
                    <div className="relative">
                        <select name="tipo-usuario" required className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-accent/50 appearance-none">
                            <option value="" disabled selected className="text-black">Selecciona una opción</option>
                            <option value="Profesionales de la salud de diversas especialidades" className="text-black">Profesionales de la salud de diversas especialidades</option>
                            <option value="Ejecutivo de la Industria Farmacéutica" className="text-black">Ejecutivo de la Industria Farmacéutica</option>
                            <option value="Médico" className="text-black">Médico</option>
                            <option value="Investigador clínico" className="text-black">Investigador clínico</option>
                            <option value="Otro" className="text-black">Otro</option>
                        </select>
                    </div>
                </div>

                {/* Interés */}
                <div className="space-y-2">
                    <label className="text-sm text-white/70">Estoy interesado/a en *</label>
                    <div className="relative">
                        <select name="interes" required className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-accent/50 appearance-none">
                            <option value="" disabled selected className="text-black">¿Cómo podemos ayudarte?</option>
                            <option value="Colaboración" className="text-black">Colaboración</option>
                            <option value="Marketing" className="text-black">Marketing</option>
                            <option value="Publicación" className="text-black">Publicación</option>
                            <option value="Entrevista" className="text-black">Entrevista</option>
                        </select>
                    </div>
                </div>

                {/* Nombre */}
                <div className="space-y-2">
                    <label className="text-sm text-white/70">Nombre *</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <User size={16} className="text-white/40" />
                        </div>
                        <input type="text" name="nombre" required placeholder="Ej: David Rivas" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-accent/50" />
                    </div>
                </div>

                {/* Correo */}
                <div className="space-y-2">
                    <label className="text-sm text-white/70">Correo electrónico *</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Mail size={16} className="text-white/40" />
                        </div>
                        <input type="email" name="correo" required placeholder="Ej: davidrivas@suempresa.com" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-accent/50" />
                    </div>
                </div>

                {/* Teléfono */}
                <div className="space-y-2">
                    <label className="text-sm text-white/70">Número de teléfono *</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Phone size={16} className="text-white/40" />
                        </div>
                        <input type="tel" name="telefono" required placeholder="Ej: 012 345 6789" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-accent/50" />
                    </div>
                </div>

                {/* Empresa */}
                <div className="space-y-2">
                    <label className="text-sm text-white/70">Empresa *</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Building2 size={16} className="text-white/40" />
                        </div>
                        <input type="text" name="empresa" required placeholder="Ej: Envato" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-accent/50" />
                    </div>
                </div>
            </div>

            {/* Mensaje */}
            <div className="space-y-2">
                <label className="text-sm text-white/70">Mensaje</label>
                <div className="relative">
                    <div className="absolute top-3 left-0 pl-4 pointer-events-none">
                        <MessageSquare size={16} className="text-white/40" />
                    </div>
                    <textarea name="mensaje" rows={4} placeholder="Escribe tu mensaje" className="w-full bg-white/5 border border-white/10 rounded-xl pt-3 pb-3 pl-10 pr-4 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-accent/50 resize-none"></textarea>
                </div>
            </div>

            {/* Aceptación */}
            <div className="pt-2 border-t border-white/10">
                <label className="flex items-start gap-3 cursor-pointer group">
                    <input type="checkbox" name="aceptacion" required className="mt-1 flex-shrink-0 w-4 h-4 rounded border-2 border-white/30 text-accent focus:ring-accent/50 bg-transparent" />
                    <span className="text-sm text-white/60 group-hover:text-white/80 transition-colors">Acepto recibir comunicaciones de Xpert Pharma</span>
                </label>
            </div>

            {/* Honeypot */}
            <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />

            {/* Error Message */}
            {status === 'error' && (
                <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg flex items-start gap-3">
                    <AlertCircle size={20} className="text-red-400 shrink-0 mt-0.5" />
                    <p className="text-sm text-red-200">
                        Hubo un problema procesando tu petición. Asegúrate de verificar que eres humano e intenta nuevamente.
                    </p>
                </div>
            )}

            {/* Turnstile */}
            <div className="pt-2 flex justify-center w-full overflow-hidden rounded-xl bg-transparent pb-2">
                <Turnstile
                    siteKey={TURNSTILE_SITE_KEY}
                    onSuccess={(t) => setToken(t)}
                    options={{ theme: 'dark' }}
                />
            </div>

            {/* Botón */}
            <button
                type="submit"
                disabled={status === 'submitting' || !token}
                className="w-full bg-gradient-to-r from-accent via-accent to-accent-soft text-primary font-bold uppercase tracking-widest text-sm py-4 rounded-xl hover:from-accent-soft hover:to-accent transition-all shadow-lg hover:shadow-accent/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
                {status === 'submitting' ? (
                    <span className="animate-pulse">Enviando Seguro...</span>
                ) : (
                    <>
                        <span>Enviar Mensaje</span>
                        <Send size={18} />
                    </>
                )}
            </button>
        </form>
    );
};
