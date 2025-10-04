
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../../components/base/Card';
import Button from '../../../components/base/Button';

const menuCategories = [
  { id: 'all', label: 'All Items' },
  { id: 'pizza', label: 'Pizza' },
  { id: 'appetizers', label: 'Appetizers' },
  { id: 'drinks', label: 'Drinks' },
  { id: 'desserts', label: 'Desserts' }
];

const initialMenuItems = [
  {
    id: 1,
    name: 'Margherita Pizza',
    description: 'Fresh mozzarella, tomato sauce, basil, olive oil',
    price: 18.99,
    category: 'pizza',
    image: 'https://readdy.ai/api/search-image?query=Delicious%20margherita%20pizza%20with%20fresh%20basil%20and%20mozzarella%2C%20wood-fired%20oven%20baked%2C%20professional%20food%20photography%2C%20appetizing%20presentation%2C%20warm%20lighting%2C%20restaurant%20quality&width=100&height=100&seq=margherita3&orientation=squarish',
    available: true,
    popular: true
  },
  {
    id: 2,
    name: 'Pepperoni Supreme',
    description: 'Pepperoni, mozzarella, tomato sauce, oregano',
    price: 21.99,
    category: 'pizza',
    image: 'https://readdy.ai/api/search-image?query=Pepperoni%20pizza%20with%20melted%20cheese%2C%20crispy%20pepperoni%20slices%2C%20golden%20crust%2C%20professional%20food%20photography%2C%20appetizing%20presentation%2C%20warm%20lighting%2C%20restaurant%20quality&width=100&height=100&seq=pepperoni2&orientation=squarish',
    available: true,
    popular: false
  },
  {
    id: 3,
    name: 'Garlic Bread',
    description: 'Crispy bread with garlic butter and herbs',
    price: 6.99,
    category: 'appetizers',
    image: 'https://readdy.ai/api/search-image?query=Golden%20garlic%20bread%20with%20herbs%20and%20butter%2C%20crispy%20texture%2C%20professional%20food%20photography%2C%20appetizing%20presentation%2C%20warm%20lighting%2C%20restaurant%20quality&width=100&height=100&seq=garlic3&orientation=squarish',
    available: true,
    popular: true
  },
  {
    id: 4,
    name: 'Spicy Arrabbiata',
    description: 'Tomato sauce, chili peppers, garlic, mozzarella',
    price: 19.99,
    category: 'pizza',
    image: 'https://readdy.ai/api/search-image?query=Spicy%20arrabbiata%20pizza%20with%20chili%20peppers%2C%20tomato%20sauce%2C%20melted%20cheese%2C%20professional%20food%20photography%2C%20appetizing%20presentation%2C%20warm%20lighting%2C%20restaurant%20quality&width=100&height=100&seq=arrabbiata2&orientation=squarish',
    available: false,
    popular: false
  }
];

export default function VendorMenu() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('all');
  const [menuItems, setMenuItems] = useState(initialMenuItems);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingItem, setEditingItem] = useState<typeof initialMenuItems[0] | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'pizza',
    popular: false,
    available: true
  });

  const filteredItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  const toggleAvailability = (itemId: number) => {
    setMenuItems(prev => prev.map(item => 
      item.id === itemId 
        ? { ...item, available: !item.available }
        : item
    ));
  };

  const deleteItem = (itemId: number) => {
    setMenuItems(prev => prev.filter(item => item.id !== itemId));
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setSelectedImage(null);
    setImageFile(null);
  };

  const openModal = (item?: typeof initialMenuItems[0]) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        name: item.name,
        description: item.description,
        price: item.price.toString(),
        category: item.category,
        popular: item.popular,
        available: item.available
      });
      setSelectedImage(item.image);
    } else {
      setEditingItem(null);
      setFormData({
        name: '',
        description: '',
        price: '',
        category: 'pizza',
        popular: false,
        available: true
      });
      setSelectedImage(null);
      setShowAddModal(true);
    }
    setImageFile(null);
  };

  const closeModal = () => {
    setShowAddModal(false);
    setEditingItem(null);
    setSelectedImage(null);
    setImageFile(null);
    setFormData({
      name: '',
      description: '',
      price: '',
      category: 'pizza',
      popular: false,
      available: true
    });
  };

  const handleSave = () => {
    if (!formData.name || !formData.description || !formData.price) {
      alert('Please fill in all required fields');
      return;
    }

    const newItem = {
      id: editingItem ? editingItem.id : Date.now(),
      name: formData.name,
      description: formData.description,
      price: parseFloat(formData.price),
      category: formData.category,
      popular: formData.popular,
      available: formData.available,
      image: selectedImage || 'https://readdy.ai/api/search-image?query=Delicious%20food%20item%2C%20professional%20food%20photography%2C%20appetizing%20presentation%2C%20warm%20lighting%2C%20restaurant%20quality&width=100&height=100&seq=default&orientation=squarish'
    };

    if (editingItem) {
      setMenuItems(prev => prev.map(item => 
        item.id === editingItem.id ? newItem : item
      ));
    } else {
      setMenuItems(prev => [...prev, newItem]);
    }

    closeModal();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button 
                onClick={() => navigate('/vendor/dashboard')}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100"
              >
                <i className="ri-arrow-left-line text-gray-700 text-lg"></i>
              </button>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Menu Management</h1>
                <p className="text-sm text-gray-600">Manage your restaurant items</p>
              </div>
            </div>
            <Button 
              size="sm"
              onClick={() => openModal()}
            >
              <i className="ri-add-line mr-1"></i>
              Add Item
            </Button>
          </div>
        </div>
      </div>

      <div className="p-4">
        {/* Category Filter */}
        <div className="mb-6">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {menuCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                  activeCategory === category.id
                    ? 'bg-orange-500 text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items */}
        <div className="space-y-4">
          {filteredItems.map((item) => (
            <Card key={item.id} className={`${!item.available ? 'opacity-60' : ''}`}>
              <div className="flex gap-4">
                <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div className="min-w-0 flex-1 pr-2">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-gray-900 text-sm truncate">
                          {item.name}
                        </h3>
                        {item.popular && (
                          <span className="bg-orange-100 text-orange-600 text-xs px-2 py-1 rounded-full font-medium">
                            Popular
                          </span>
                        )}
                        {!item.available && (
                          <span className="bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full font-medium">
                            Unavailable
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-600 mb-2 line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                    <span className="text-lg font-bold text-gray-900 flex-shrink-0">
                      ${item.price}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleAvailability(item.id)}
                        className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
                          item.available
                            ? 'bg-green-100 text-green-700 hover:bg-green-200'
                            : 'bg-red-100 text-red-700 hover:bg-red-200'
                        }`}
                      >
                        {item.available ? 'Available' : 'Unavailable'}
                      </button>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openModal(item)}
                        className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center hover:bg-blue-200 transition-colors"
                      >
                        <i className="ri-edit-line text-sm"></i>
                      </button>
                      <button
                        onClick={() => deleteItem(item.id)}
                        className="w-8 h-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center hover:bg-red-200 transition-colors"
                      >
                        <i className="ri-delete-bin-line text-sm"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <Card className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-restaurant-line text-gray-400 text-2xl"></i>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">No Items Found</h3>
            <p className="text-gray-500 text-sm mb-4">
              {activeCategory === 'all' 
                ? 'Start by adding your first menu item'
                : `No items in ${menuCategories.find(c => c.id === activeCategory)?.label} category`
              }
            </p>
            <Button onClick={() => openModal()}>
              Add Menu Item
            </Button>
          </Card>
        )}
      </div>

      {/* Add/Edit Item Modal */}
      {(showAddModal || editingItem) && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-white rounded-t-3xl w-full max-h-[90vh] overflow-hidden">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">
                  {editingItem ? 'Edit Item' : 'Add New Item'}
                </h3>
                <button 
                  onClick={closeModal}
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
                >
                  <i className="ri-close-line text-gray-600"></i>
                </button>
              </div>
            </div>
            
            <div className="p-4 overflow-y-auto max-h-[70vh]">
              <div className="space-y-4">
                {/* Image Upload Section */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Item Image</label>
                  <div className="space-y-3">
                    {selectedImage ? (
                      <div className="relative">
                        <div className="w-full h-48 rounded-xl overflow-hidden bg-gray-100">
                          <img 
                            src={selectedImage} 
                            alt="Preview"
                            className="w-full h-full object-cover object-center"
                          />
                        </div>
                        <button
                          onClick={removeImage}
                          className="absolute top-2 right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
                        >
                          <i className="ri-close-line text-sm"></i>
                        </button>
                      </div>
                    ) : (
                      <div className="w-full h-48 border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 transition-colors">
                        <i className="ri-image-add-line text-gray-400 text-3xl mb-2"></i>
                        <p className="text-sm text-gray-500 mb-2">Upload item image</p>
                        <p className="text-xs text-gray-400">JPG, PNG up to 10MB</p>
                      </div>
                    )}
                    
                    <div className="flex gap-2">
                      <label className="flex-1">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                        <div className="w-full py-2 px-4 bg-orange-100 text-orange-600 rounded-xl text-center text-sm font-medium hover:bg-orange-200 transition-colors cursor-pointer">
                          <i className="ri-upload-line mr-1"></i>
                          {selectedImage ? 'Change Image' : 'Upload Image'}
                        </div>
                      </label>
                      
                      <button
                        type="button"
                        className="px-4 py-2 bg-gray-100 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-200 transition-colors"
                        onClick={() => {
                          const randomImages = [
                            'https://readdy.ai/api/search-image?query=Delicious%20pizza%20with%20melted%20cheese%20and%20fresh%20toppings%2C%20professional%20food%20photography%2C%20appetizing%20presentation%2C%20warm%20lighting%2C%20restaurant%20quality&width=300&height=200&seq=sample1&orientation=landscape',
                            'https://readdy.ai/api/search-image?query=Fresh%20salad%20with%20mixed%20greens%20and%20vegetables%2C%20healthy%20food%20photography%2C%20vibrant%20colors%2C%20clean%20presentation%2C%20restaurant%20quality&width=300&height=200&seq=sample2&orientation=landscape',
                            'https://readdy.ai/api/search-image?query=Gourmet%20burger%20with%20fresh%20ingredients%2C%20professional%20food%20photography%2C%20appetizing%20presentation%2C%20warm%20lighting%2C%20restaurant%20quality&width=300&height=200&seq=sample3&orientation=landscape'
                          ];
                          setSelectedImage(randomImages[Math.floor(Math.random() * randomImages.length)]);
                        }}
                      >
                        <i className="ri-magic-line mr-1"></i>
                        Sample
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Item Name *</label>
                  <input
                    type="text"
                    className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="Enter item name"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
                  <textarea
                    className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
                    rows={3}
                    placeholder="Describe your item"
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Price ($) *</label>
                    <input
                      type="number"
                      step="0.01"
                      className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                      placeholder="0.00"
                      value={formData.price}
                      onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                    <select 
                      className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                      value={formData.category}
                      onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                    >
                      <option value="pizza">Pizza</option>
                      <option value="appetizers">Appetizers</option>
                      <option value="drinks">Drinks</option>
                      <option value="desserts">Desserts</option>
                    </select>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="popular"
                    className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
                    checked={formData.popular}
                    onChange={(e) => setFormData(prev => ({ ...prev, popular: e.target.checked }))}
                  />
                  <label htmlFor="popular" className="text-sm text-gray-700">Mark as Popular</label>
                </div>
                
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="available"
                    className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
                    checked={formData.available}
                    onChange={(e) => setFormData(prev => ({ ...prev, available: e.target.checked }))}
                  />
                  <label htmlFor="available" className="text-sm text-gray-700">Available for orders</label>
                </div>
              </div>
            </div>
            
            <div className="p-4 border-t border-gray-200">
              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={closeModal}
                >
                  Cancel
                </Button>
                <Button 
                  className="flex-1"
                  onClick={handleSave}
                >
                  {editingItem ? 'Update Item' : 'Add Item'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
