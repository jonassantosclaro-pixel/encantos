import React from "react";
import { Settings, Save, AlertCircle, Phone, Mail, FileText, Globe } from "lucide-react";
import { StoreSettings, SocialLinks } from "../types";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";

interface AdminSettingsProps {
  settings: StoreSettings | null;
  socialLinks: SocialLinks | null;
  onRefresh: () => void;
}

export default function AdminSettings({
  settings,
  socialLinks,
  onRefresh
}: AdminSettingsProps) {
  const [whatsapp, setWhatsapp] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [aboutText, setAboutText] = React.useState("");
  const [historyText, setHistoryText] = React.useState("");
  const [shippingBaseSP, setShippingBaseSP] = React.useState("");
  const [shippingBaseOthers, setShippingBaseOthers] = React.useState("");

  const [instagram, setInstagram] = React.useState("");
  const [facebook, setFacebook] = React.useState("");
  const [tiktok, setTiktok] = React.useState("");

  const [isSaving, setIsSaving] = React.useState(false);

  React.useEffect(() => {
    if (settings) {
      setWhatsapp(settings.whatsapp);
      setEmail(settings.email);
      setAboutText(settings.aboutText);
      setHistoryText(settings.historyText);
      setShippingBaseSP(settings.shippingBaseSP.toString());
      setShippingBaseOthers(settings.shippingBaseOthers.toString());
    }
    if (socialLinks) {
      setInstagram(socialLinks.instagram);
      setFacebook(socialLinks.facebook);
      setTiktok(socialLinks.tiktok);
    }
  }, [settings, socialLinks]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      // 1. Update Settings
      await updateDoc(doc(db, "settings", "store_config"), {
        whatsapp: whatsapp.trim(),
        email: email.trim(),
        aboutText: aboutText.trim(),
        historyText: historyText.trim(),
        shippingBaseSP: parseFloat(shippingBaseSP) || 0,
        shippingBaseOthers: parseFloat(shippingBaseOthers) || 0
      });

      // 2. Update Social Links
      await updateDoc(doc(db, "socialLinks", "config"), {
        instagram: instagram.trim(),
        facebook: facebook.trim(),
        tiktok: tiktok.trim()
      });

      alert("Configurações atualizadas com sucesso!");
      onRefresh();
    } catch (err) {
      console.error(err);
      alert("Erro ao salvar as configurações.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6 font-sans text-xs">
      
      {/* Title */}
      <div>
        <h2 className="font-serif text-2xl font-bold text-brand-dark">Configurações Gerais da Loja</h2>
        <p className="text-xs text-brand-dark/60 mt-0.5">
          Ajuste as chaves de contato do WhatsApp, as taxas base de frete e os textos explicativos das páginas institucionais.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        
        {/* Left Col: Contact and rates (7 cols) */}
        <div className="md:col-span-7 space-y-6">
          <div className="luxury-card rounded-2xl p-6 bg-white space-y-4">
            <h3 className="font-serif font-bold text-sm text-brand-dark flex items-center space-x-1.5 border-b border-brand-gold/10 pb-2">
              <Phone className="w-4 h-4 text-brand-gold" />
              <span>Canais de Atendimento & Frete</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-brand-dark/80 mb-1">WhatsApp de Contato (com DDD) *</label>
                <input
                  type="text"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value.replace(/\D/g, ""))}
                  placeholder="Ex: 11914966291"
                  className="w-full px-4 py-2 border border-brand-gold/20 focus:border-brand-red rounded-lg text-sm bg-brand-beige/10 font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-brand-dark/80 mb-1">E-mail Comercial *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="useencantosdeoya@gmail.com"
                  className="w-full px-4 py-2 border border-brand-gold/20 focus:border-brand-red rounded-lg text-sm bg-brand-beige/10"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block font-semibold text-brand-dark/80 mb-1">Taxa Base de Frete SP (R$)</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={shippingBaseSP}
                  onChange={(e) => setShippingBaseSP(e.target.value)}
                  placeholder="15.00"
                  className="w-full px-4 py-2 border border-brand-gold/20 focus:border-brand-red rounded-lg text-sm bg-brand-beige/10"
                />
              </div>
              <div>
                <label className="block font-semibold text-brand-dark/80 mb-1">Taxa Base de Frete Outros Estados (R$)</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={shippingBaseOthers}
                  onChange={(e) => setShippingBaseOthers(e.target.value)}
                  placeholder="25.00"
                  className="w-full px-4 py-2 border border-brand-gold/20 focus:border-brand-red rounded-lg text-sm bg-brand-beige/10"
                />
              </div>
            </div>
          </div>

          <div className="luxury-card rounded-2xl p-6 bg-white space-y-4">
            <h3 className="font-serif font-bold text-sm text-brand-dark flex items-center space-x-1.5 border-b border-brand-gold/10 pb-2">
              <FileText className="w-4 h-4 text-brand-gold" />
              <span>Textos Institucionais</span>
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block font-semibold text-brand-dark/80 mb-1">Texto Institucional: "Sobre Nós"</label>
                <textarea
                  rows={4}
                  required
                  value={aboutText}
                  onChange={(e) => setAboutText(e.target.value)}
                  className="w-full px-4 py-2 border border-brand-gold/20 focus:border-brand-red rounded-lg text-sm bg-brand-beige/10 leading-relaxed font-sans"
                />
              </div>
              <div>
                <label className="block font-semibold text-brand-dark/80 mb-1">Texto Institucional: "A História de Oyá"</label>
                <textarea
                  rows={4}
                  required
                  value={historyText}
                  onChange={(e) => setHistoryText(e.target.value)}
                  className="w-full px-4 py-2 border border-brand-gold/20 focus:border-brand-red rounded-lg text-sm bg-brand-beige/10 leading-relaxed font-sans"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Col: Social media (5 cols) */}
        <div className="md:col-span-5 space-y-6">
          <div className="luxury-card rounded-2xl p-6 bg-white space-y-4">
            <h3 className="font-serif font-bold text-sm text-brand-dark flex items-center space-x-1.5 border-b border-brand-gold/10 pb-2">
              <Globe className="w-4 h-4 text-brand-gold" />
              <span>Redes Sociais da Marca</span>
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block font-semibold text-brand-dark/80 mb-1">Link do Instagram</label>
                <input
                  type="url"
                  value={instagram}
                  onChange={(e) => setInstagram(e.target.value)}
                  placeholder="https://instagram.com/nomedaloja"
                  className="w-full px-4 py-2 border border-brand-gold/20 focus:border-brand-red rounded-lg text-sm bg-brand-beige/10"
                />
              </div>
              <div>
                <label className="block font-semibold text-brand-dark/80 mb-1">Link do Facebook</label>
                <input
                  type="url"
                  value={facebook}
                  onChange={(e) => setFacebook(e.target.value)}
                  placeholder="https://facebook.com/nomedaloja"
                  className="w-full px-4 py-2 border border-brand-gold/20 focus:border-brand-red rounded-lg text-sm bg-brand-beige/10"
                />
              </div>
              <div>
                <label className="block font-semibold text-brand-dark/80 mb-1">Link do TikTok</label>
                <input
                  type="url"
                  value={tiktok}
                  onChange={(e) => setTiktok(e.target.value)}
                  placeholder="https://tiktok.com/@nomedaloja"
                  className="w-full px-4 py-2 border border-brand-gold/20 focus:border-brand-red rounded-lg text-sm bg-brand-beige/10"
                />
              </div>
            </div>
          </div>

          {/* Submit ring */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSaving}
              className="w-full py-4 bg-brand-red hover:bg-brand-red-deep disabled:opacity-40 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-md transition-all flex items-center justify-center space-x-2 border border-brand-red/25"
            >
              <Save className="w-4 h-4" />
              <span>{isSaving ? "Gravando Configurações..." : "Salvar Configurações"}</span>
            </button>
          </div>
        </div>

      </form>

    </div>
  );
}
