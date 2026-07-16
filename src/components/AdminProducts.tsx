import React from "react";
import { PlusCircle, Search, Edit2, Trash2, Tag, AlertCircle, ShoppingBag, Eye } from "lucide-react";
import { Product } from "../types";
import { collection, addDoc, doc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "../firebase";

interface AdminProductsProps {
  products: Product[];
  onRefresh: () => void;
}

export default function AdminProducts({ products, onRefresh }: AdminProductsProps) {
  const [search, setSearch] = React.useState("");
  const [categoryFilter, setCategoryFilter] = React.useState("Todas");

  // Form Mode
  const [isFormOpen, setIsFormOpen] = React.useState(false);
  const [formMode, setFormMode] = React.useState<"add" | "edit">("add");
  const [selectedProductId, setSelectedProductId] = React.useState<string | null>(null);

  // Form fields
  const [name, setName] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [price, setPrice] = React.useState("");
  const [promoPrice, setPromoPrice] = React.useState("");
  const [imageUrl, setImageUrl] = React.useState("");
  const [category, setCategory] = React.useState("Guias e Fios");
  const [tagsInput, setTagsInput] = React.useState("");
  const [stock, setStock] = React.useState("");

  const categories = [
    "Guias e Fios",
    "Imagens e Esculturas",
    "Moda Afro",
    "Acessórios e Joias",
    "Cosmética e Aromas",
    "Banhos e Ervas",
    "Artigos de Altar",
    "Outros"
  ];

  const handleOpenAddForm = () => {
    setFormMode("add");
    setSelectedProductId(null);
    setName("");
    setDescription("");
    setPrice("");
    setPromoPrice("");
    setImageUrl("");
    setCategory("Guias e Fios");
    setTagsInput("");
    setStock("");
    setIsFormOpen(true);
  };

  const handleOpenEditForm = (prod: Product) => {
    setFormMode("edit");
    setSelectedProductId(prod.id);
    setName(prod.name);
    setDescription(prod.description);
    setPrice(prod.price.toString());
    setPromoPrice(prod.promoPrice !== null ? prod.promoPrice.toString() : "");
    setImageUrl(prod.images[0] || "");
    setCategory(prod.category);
    setTagsInput(prod.tags ? prod.tags.join(", ") : "");
    setStock(prod.stock.toString());
    setIsFormOpen(true);
  };

  const handleDeleteProduct = async (productId: string) => {
    if (!window.confirm("Deseja realmente excluir este produto? Esta ação não pode ser desfeita.")) return;
    try {
      await deleteDoc(doc(db, "products", productId));
      alert("Produto deletado com sucesso!");
      onRefresh();
    } catch (err) {
      console.error(err);
      alert("Erro ao excluir produto.");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !description.trim() || !price || !stock) {
      alert("Por favor, preencha todos os campos obrigatórios.");
      return;
    }

    const priceNum = parseFloat(price);
    const promoNum = promoPrice.trim() !== "" ? parseFloat(promoPrice) : null;
    const stockNum = parseInt(stock);

    const tagsArray = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t !== "");

    // Use default Unsplash placeholder if none provided
    const finalImages = [imageUrl.trim() || "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=600"];

    const payload = {
      name: name.trim(),
      description: description.trim(),
      price: priceNum,
      promoPrice: promoNum,
      images: finalImages,
      category,
      tags: tagsArray,
      stock: stockNum,
      createdAt: new Date().toISOString()
    };

    try {
      if (formMode === "add") {
        await addDoc(collection(db, "products"), payload);
        alert("Produto adicionado com sucesso!");
      } else if (formMode === "edit" && selectedProductId) {
        await updateDoc(doc(db, "products", selectedProductId), {
          name: payload.name,
          description: payload.description,
          price: payload.price,
          promoPrice: payload.promoPrice,
          images: payload.images,
          category: payload.category,
          tags: payload.tags,
          stock: payload.stock
        });
        alert("Produto atualizado com sucesso!");
      }
      setIsFormOpen(false);
      onRefresh();
    } catch (err) {
      console.error(err);
      alert("Erro ao salvar produto.");
    }
  };

  // Filter items
  const filteredProducts = products.filter((prod) => {
    const matchesSearch = prod.name.toLowerCase().includes(search.toLowerCase()) || 
                          prod.category.toLowerCase().includes(search.toLowerCase()) || 
                          (prod.tags && prod.tags.some(t => t.toLowerCase().includes(search.toLowerCase())));
    const matchesCategory = categoryFilter === "Todas" || prod.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 font-sans">
      
      {/* Page Title & Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-medium text-brand-dark">Produtos & Controle de Estoque</h2>
          <p className="text-xs text-brand-dark/60 mt-1 font-light">
            Cadastre novos artigos sagrados, gerencie o estoque real-time e edite preços promocionais.
          </p>
        </div>
        <button
          onClick={handleOpenAddForm}
          className="px-5 py-3 bg-brand-red hover:bg-brand-red-deep text-white text-[10px] uppercase tracking-wider font-semibold transition-colors flex items-center space-x-2 border border-brand-red cursor-pointer"
        >
          <PlusCircle className="w-4.5 h-4.5" />
          <span>Cadastrar Novo Artigo</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="border border-brand-gold/25 p-4 bg-white flex flex-col md:flex-row gap-4 items-center">
        
        {/* Search Input */}
        <div className="relative w-full md:flex-grow">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-dark/40 w-4 h-4" />
          <input
            type="text"
            placeholder="Buscar por nome, tag ou categoria..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 border border-brand-gold/20 focus:border-brand-red text-xs bg-brand-beige/5 focus:outline-none transition-all"
          />
        </div>

        {/* Category Dropdown */}
        <div className="w-full md:w-64">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full px-4 py-2.5 border border-brand-gold/20 focus:border-brand-red text-xs bg-brand-beige/5 font-medium focus:outline-none cursor-pointer transition-all"
          >
            <option value="Todas">Todas as Categorias</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

      </div>

      {/* CRUD Product Modal Dialog Form */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-dark/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white border border-brand-gold/25 overflow-hidden max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            
            <div className="p-6 border-b border-brand-gold/15 flex justify-between items-center bg-brand-beige/10">
              <h3 className="font-serif text-lg font-medium text-brand-dark">
                {formMode === "add" ? "Cadastrar Novo Artigo Sagrado" : "Editar Artigo de Axé"}
              </h3>
              <button 
                onClick={() => setIsFormOpen(false)}
                className="p-1.5 border border-brand-gold/20 hover:border-brand-red text-brand-dark hover:text-brand-red cursor-pointer transition-all text-xs"
              >
                Voltar
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4 text-xs">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-brand-dark/70 mb-1">Nome do Produto *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex: Escultura de Oyá de Ouro"
                    className="w-full px-4 py-2 border border-brand-gold/20 focus:border-brand-red text-sm bg-brand-beige/5 focus:outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-brand-dark/70 mb-1">Categoria *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-2 border border-brand-gold/20 focus:border-brand-red text-sm bg-brand-beige/5 font-medium focus:outline-none cursor-pointer transition-all"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-wider text-brand-dark/70 mb-1">Descrição Detalhada *</label>
                <textarea
                  required
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Descreva as especificações, materiais e finalidade espiritual..."
                  className="w-full px-4 py-2 border border-brand-gold/20 focus:border-brand-red text-sm bg-brand-beige/5 leading-relaxed font-sans focus:outline-none transition-all"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-brand-dark/70 mb-1">Preço Normal (R$) *</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="99.90"
                    className="w-full px-4 py-2 border border-brand-gold/20 focus:border-brand-red text-sm bg-brand-beige/5 focus:outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-brand-dark/70 mb-1">Preço Promocional (R$)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={promoPrice}
                    onChange={(e) => setPromoPrice(e.target.value)}
                    placeholder="Ex: 79.90"
                    className="w-full px-4 py-2 border border-brand-gold/20 focus:border-brand-red text-sm bg-brand-beige/5 focus:outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-brand-dark/70 mb-1">Qtd em Estoque *</label>
                  <input
                    type="number"
                    required
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    placeholder="Ex: 10"
                    className="w-full px-4 py-2 border border-brand-gold/20 focus:border-brand-red text-sm bg-brand-beige/5 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-brand-dark/70 mb-1">Link de Imagem (URL)</label>
                  <input
                    type="text"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="Cole a URL da imagem (Unsplash, etc.)"
                    className="w-full px-4 py-2 border border-brand-gold/20 focus:border-brand-red text-sm bg-brand-beige/5 focus:outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-brand-dark/70 mb-1">Tags (separadas por vírgula)</label>
                  <input
                    type="text"
                    value={tagsInput}
                    onChange={(e) => setTagsInput(e.target.value)}
                    placeholder="Ex: Iansã, Guia, Metal, Amuleto"
                    className="w-full px-4 py-2 border border-brand-gold/20 focus:border-brand-red text-sm bg-brand-beige/5 focus:outline-none transition-all"
                  />
                </div>
              </div>

              {/* Action buttons inside form */}
              <div className="pt-4 border-t border-brand-gold/15 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="px-6 py-3 bg-brand-beige/20 hover:bg-brand-beige border border-brand-gold/20 text-brand-dark font-semibold text-xs uppercase tracking-wider transition-all cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-8 py-3 bg-brand-red hover:bg-brand-red-deep text-white font-semibold text-xs uppercase tracking-wider border border-brand-red cursor-pointer transition-all"
                >
                  Salvar Artigo
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* Grid of Products list */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.length === 0 ? (
          <div className="col-span-full border border-brand-gold/25 bg-white p-12 text-center text-brand-dark/50 font-light">
            Nenhum produto cadastrado com os critérios buscados.
          </div>
        ) : (
          filteredProducts.map((prod) => {
            const hasPromo = prod.promoPrice !== null && prod.promoPrice < prod.price;
            const isOutOfStock = prod.stock <= 0;

            return (
              <div 
                key={prod.id} 
                className="group relative bg-white overflow-hidden border border-brand-gold/15 hover:border-brand-gold/30 transition-all flex flex-col h-full"
              >
                {/* Image panel */}
                <div className="relative aspect-video overflow-hidden bg-brand-beige">
                  <img
                    src={prod.images[0]}
                    alt={prod.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {isOutOfStock ? (
                    <span className="absolute top-2 left-2 bg-brand-red text-brand-beige text-[9px] font-semibold px-2 py-0.5 border border-brand-red">
                      Esgotado
                    </span>
                  ) : prod.stock <= 3 ? (
                    <span className="absolute top-2 left-2 bg-amber-600 text-white text-[9px] font-semibold px-2 py-0.5 border border-amber-600">
                      Últimas {prod.stock} un!
                    </span>
                  ) : (
                    <span className="absolute top-2 left-2 bg-emerald-600 text-white text-[9px] font-semibold px-2 py-0.5 border border-emerald-600">
                      Qtd: {prod.stock}
                    </span>
                  )}
                  <span className="absolute top-2 right-2 bg-brand-dark text-brand-gold text-[9px] font-semibold px-2 py-0.5 border border-brand-gold/20 uppercase tracking-wider">
                    {prod.category}
                  </span>
                </div>

                {/* Content body */}
                <div className="p-4 flex flex-col justify-between flex-grow">
                  <div className="space-y-1">
                    <h4 className="font-serif font-medium text-brand-dark text-sm leading-tight truncate">
                      {prod.name}
                    </h4>
                    <p className="text-[11px] text-brand-dark/60 font-sans line-clamp-2 leading-relaxed">
                      {prod.description}
                    </p>
                  </div>

                  {/* Prices & Controls */}
                  <div className="pt-3 mt-3 border-t border-brand-gold/10 flex flex-col space-y-3">
                    <div className="flex items-baseline space-x-2">
                      {hasPromo ? (
                        <>
                          <span className="text-[10px] text-brand-dark/45 line-through">
                            R$ {prod.price.toFixed(2)}
                          </span>
                          <span className="text-sm font-serif font-bold text-brand-red">
                            R$ {prod.promoPrice!.toFixed(2)}
                          </span>
                        </>
                      ) : (
                        <span className="text-sm font-serif font-semibold text-brand-dark">
                          R$ {prod.price.toFixed(2)}
                        </span>
                      )}
                    </div>

                    {/* CRUD edit delete buttons */}
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => handleOpenEditForm(prod)}
                        className="py-1.5 px-3 bg-brand-beige border border-brand-gold/15 hover:border-brand-red text-brand-dark hover:text-brand-red text-[10px] uppercase tracking-wider font-semibold transition-all flex items-center justify-center space-x-1 cursor-pointer"
                      >
                        <Edit2 className="w-3 h-3 text-brand-gold" />
                        <span>Editar</span>
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(prod.id)}
                        className="py-1.5 px-3 bg-transparent border border-brand-red/20 hover:bg-brand-red hover:text-white text-brand-red text-[10px] uppercase tracking-wider font-semibold transition-all flex items-center justify-center space-x-1 cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Excluir</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

    </div>
  );
}
