import React from 'react';
import { useForm } from 'react-hook-form';
import { Plus, Trash2, Edit2, Image as ImageIcon, Video, Loader2, X, DollarSign, Tag, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { supabase, Product } from '../lib/supabase';
import { formatPrice, cn } from '../lib/utils';

type ProductFormData = {
  name: string;
  description: string;
  price: number;
  category: string;
  media_type: 'image' | 'video';
};

export const Admin = () => {
  const [products, setProducts] = React.useState<Product[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [editingProduct, setEditingProduct] = React.useState<Product | null>(null);
  const [uploading, setUploading] = React.useState(false);
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = React.useState<string | null>(null);

  const { register, handleSubmit, reset, setValue, watch } = useForm<ProductFormData>();
  const mediaType = watch('media_type', 'image');

  const fetchProducts = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });

    if (data) setProducts(data);
    setLoading(false);
  };

  React.useEffect(() => {
    fetchProducts();
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const onSubmit = async (data: ProductFormData) => {
    try {
      setUploading(true);
      let mediaUrl = editingProduct?.media_url || '';

      if (selectedFile) {
        const fileExt = selectedFile.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `product-media/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('media')
          .upload(filePath, selectedFile);

        if (uploadError) throw uploadError;

        const { data: publicUrlData } = supabase.storage
          .from('media')
          .getPublicUrl(filePath);

        mediaUrl = publicUrlData.publicUrl;
      }

      if (editingProduct) {
        const { error } = await supabase
          .from('products')
          .update({
            ...data,
            media_url: mediaUrl,
          })
          .eq('id', editingProduct.id);

        if (error) throw error;
      } else {
        const { error } = await supabase.from('products').insert([
          {
            ...data,
            media_url: mediaUrl,
          },
        ]);

        if (error) throw error;
      }

      setIsModalOpen(false);
      setEditingProduct(null);
      setSelectedFile(null);
      setPreviewUrl(null);
      reset();
      fetchProducts();
    } catch (error: any) {
      alert(error.message);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      const { error } = await supabase.from('products').delete().eq('id', id);
      if (error) alert(error.message);
      else fetchProducts();
    }
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setValue('name', product.name);
    setValue('description', product.description);
    setValue('price', product.price);
    setValue('category', product.category);
    setValue('media_type', product.media_type);
    setPreviewUrl(product.media_url);
    setIsModalOpen(true);
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#F5F2ED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-serif">Product Management</h1>
            <p className="text-luxury-black/40 text-sm uppercase tracking-widest">CMS Dashboard</p>
          </div>
          <button
            onClick={() => {
              setEditingProduct(null);
              reset();
              setPreviewUrl(null);
              setIsModalOpen(true);
            }}
            className="bg-luxury-black text-white px-8 py-4 rounded-full text-xs uppercase tracking-widest font-bold flex items-center justify-center space-x-2 hover:bg-gold transition-colors"
          >
            <Plus size={18} />
            <span>Add New Product</span>
          </button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <Loader2 className="animate-spin text-gold" size={48} />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <motion.div
                layout
                key={product.id}
                className="bg-white rounded-3xl overflow-hidden border border-luxury-black/5 shadow-sm group"
              >
                <div className="relative aspect-video bg-luxury-black/5">
                   {product.media_type === 'video' ? (
                    <video src={product.media_url} className="w-full h-full object-cover" muted />
                  ) : (
                    <img src={product.media_url} alt={product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  )}
                  <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => openEditModal(product)}
                      className="p-2 bg-white rounded-full text-luxury-black hover:text-gold shadow-lg transition-colors"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="p-2 bg-white rounded-full text-luxury-black hover:text-red-500 shadow-lg transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-gold font-bold mb-1">{product.category}</p>
                      <h3 className="font-serif text-xl">{product.name}</h3>
                    </div>
                    <p className="font-bold text-lg">{formatPrice(product.price)}</p>
                  </div>
                  <p className="text-sm text-luxury-black/60 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {products.length === 0 && !loading && (
          <div className="text-center py-32 bg-white rounded-3xl border border-dashed border-luxury-black/20">
            <p className="text-luxury-black/40 italic mb-6">No products found. Start by adding your first luxury item.</p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="text-gold font-bold uppercase tracking-widest text-xs border-b border-gold pb-1"
            >
              Add Product
            </button>
          </div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-luxury-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="p-8 border-b border-luxury-black/5 flex justify-between items-center">
                <h2 className="text-2xl font-serif">
                  {editingProduct ? 'Edit Product' : 'Add New Product'}
                </h2>
                <button onClick={() => setIsModalOpen(false)} className="text-luxury-black/40 hover:text-luxury-black">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-6 overflow-y-auto max-h-[70vh]">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-luxury-black/60 flex items-center gap-2">
                      <Tag size={12} /> Product Name
                    </label>
                    <input
                      {...register('name', { required: true })}
                      className="w-full px-4 py-3 bg-luxury-black/5 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold/20 border border-transparent focus:border-gold/30 transition-all"
                      placeholder="e.g. Royal Oak Chronograph"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-luxury-black/60 flex items-center gap-2">
                      <DollarSign size={12} /> Price (USD)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      {...register('price', { required: true, valueAsNumber: true })}
                      className="w-full px-4 py-3 bg-luxury-black/5 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold/20 border border-transparent focus:border-gold/30 transition-all"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-luxury-black/60 flex items-center gap-2">
                    <FileText size={12} /> Description
                  </label>
                  <textarea
                    {...register('description', { required: true })}
                    rows={4}
                    className="w-full px-4 py-3 bg-luxury-black/5 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold/20 border border-transparent focus:border-gold/30 transition-all resize-none"
                    placeholder="Describe the exquisite details..."
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-luxury-black/60">Category</label>
                    <select
                      {...register('category', { required: true })}
                      className="w-full px-4 py-3 bg-luxury-black/5 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold/20 border border-transparent focus:border-gold/30 transition-all appearance-none"
                    >
                      <option value="Watches">Watches</option>
                      <option value="Accessories">Accessories</option>
                      <option value="Jewelry">Jewelry</option>
                      <option value="Limited Edition">Limited Edition</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-luxury-black/60">Media Type</label>
                    <div className="flex space-x-4">
                      <button
                        type="button"
                        onClick={() => setValue('media_type', 'image')}
                        className={cn(
                          "flex-1 py-3 rounded-xl border flex items-center justify-center space-x-2 transition-all",
                          mediaType === 'image' ? "bg-gold text-white border-gold" : "bg-white border-luxury-black/10 text-luxury-black/60"
                        )}
                      >
                        <ImageIcon size={16} />
                        <span>Image</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setValue('media_type', 'video')}
                        className={cn(
                          "flex-1 py-3 rounded-xl border flex items-center justify-center space-x-2 transition-all",
                          mediaType === 'video' ? "bg-gold text-white border-gold" : "bg-white border-luxury-black/10 text-luxury-black/60"
                        )}
                      >
                        <Video size={16} />
                        <span>Video</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-luxury-black/60">Upload Media</label>
                  <div className="relative border-2 border-dashed border-luxury-black/10 rounded-2xl p-8 text-center hover:border-gold/50 transition-colors">
                    {previewUrl ? (
                      <div className="relative aspect-video rounded-xl overflow-hidden">
                        {mediaType === 'video' ? (
                          <video src={previewUrl} className="w-full h-full object-cover" controls />
                        ) : (
                          <img src={previewUrl} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedFile(null);
                            setPreviewUrl(null);
                          }}
                          className="absolute top-2 right-2 p-1 bg-white rounded-full shadow-lg text-red-500"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <div className="w-12 h-12 bg-gold-light rounded-full flex items-center justify-center mx-auto mb-4">
                          <Plus className="text-gold" />
                        </div>
                        <p className="text-sm font-medium">Click to upload or drag and drop</p>
                        <p className="text-xs text-luxury-black/40">PNG, JPG, MP4 up to 50MB</p>
                      </div>
                    )}
                    <input
                      type="file"
                      accept={mediaType === 'video' ? 'video/*' : 'image/*'}
                      onChange={handleFileChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={uploading}
                    className="w-full bg-luxury-black text-white py-4 rounded-full text-xs uppercase tracking-[0.2em] font-bold hover:bg-gold transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
                  >
                    {uploading ? (
                      <>
                        <Loader2 className="animate-spin" size={18} />
                        <span>Processing...</span>
                      </>
                    ) : (
                      <span>{editingProduct ? 'Update Product' : 'Publish Product'}</span>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
