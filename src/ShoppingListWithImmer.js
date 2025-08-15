import { useState } from 'react';
import { useImmer } from 'use-immer';

// A simple utility to generate unique IDs
let nextId = 3;

const initialList = [
  {
    id: 0,
    name: 'Apples',
    quantity: 5,
    details: { category: 'Fruit', notes: 'Buy organic' },
  },
  {
    id: 1,
    name: 'Milk',
    quantity: 1,
    details: { category: 'Dairy', notes: 'Whole milk' },
  },
  {
    id: 2,
    name: 'Bread',
    quantity: 1,
    details: { category: 'Bakery', notes: 'Sourdough' },
  },
];

function ShoppingListWithImmer() {
  const [shoppingList, updateShoppingList] = useImmer(initialList);
  const [newItemName, setNewItemName] = useState('');

  // --- MODIFIED: Add a new item with auto-category matching ---
  const handleAddItem = () => {
    const trimmedName = newItemName.trim();
    if (!trimmedName) return; // Prevent adding empty items
    
    updateShoppingList(draft => {
      // Check if an item with the same name exists (case-insensitive)
      const existingItem = draft.find(
        item => item.name.toLowerCase() === trimmedName.toLowerCase()
      );
      
      // Use existing category or default to 'Misc'
      const newCategory = existingItem ? existingItem.details.category : 'Misc';

      draft.push({
        id: nextId++,
        name: trimmedName,
        quantity: 1,
        details: { category: newCategory, notes: '' },
      });
    });
    setNewItemName(''); // Clear input field
  };

  // --- MODIFIED: A single, flexible function to handle all updates ---
  const handleUpdateItem = (itemId, field, value) => {
    updateShoppingList(draft => {
      const itemToUpdate = draft.find(item => item.id === itemId);
      if (itemToUpdate) {
        if (field === 'quantity') {
            // Ensure quantity is a positive number
            itemToUpdate.quantity = Math.max(1, parseInt(value, 10) || 1);
        } else if (field === 'category') {
            itemToUpdate.details.category = value;
        } else if (field === 'notes') {
            itemToUpdate.details.notes = value;
        }
      }
    });
  };

  const handleRemoveItem = (itemId) => {
    updateShoppingList(draft => {
      const index = draft.findIndex(item => item.id === itemId);
      if (index !== -1) {
        draft.splice(index, 1);
      }
    });
  };

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: '600px', margin: 'auto' }}>
        <h1>Shopping List 🛒</h1>

      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={newItemName}
          onChange={(e) => setNewItemName(e.target.value)}
          placeholder="Add new item here..."
          style={{ marginRight: '10px', padding: '8px', width: '250px' }}
        />
        <button onClick={handleAddItem} style={{ padding: '8px' }}>Add Item</button>
      </div>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {shoppingList.map((item) => (
          <li key={item.id} style={{ border: '1px solid #ccc', borderRadius: '5px', padding: '15px', marginBottom: '10px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <strong style={{ fontSize: '1.2em' }}>{item.name}</strong>
              <button onClick={() => handleRemoveItem(item.id)} style={{ background: 'salmon', color: 'white', border: 'none', padding: '8px 12px', cursor: 'pointer' }}>
                Remove
              </button>
            </div>
            
            {/* --- MODIFIED: Update Controls with editable Category --- */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', alignItems: 'center' }}>
                <span>
                    Quantity: 
                    <button onClick={() => handleUpdateItem(item.id, 'quantity', item.quantity + 1)} style={{ margin: '0 5px' }}>+</button>
                    {item.quantity}
                    <button onClick={() => handleUpdateItem(item.id, 'quantity', item.quantity - 1)} style={{ margin: '0 5px' }}>-</button>
                </span>

                <span>
                    Category:
                    <input 
                      type="text" 
                      value={item.details.category}
                      onChange={(e) => handleUpdateItem(item.id, 'category', e.target.value)}
                      style={{ marginLeft: '5px', padding: '5px', width: '100px' }}
                    />
                </span>

                <span style={{ gridColumn: 'span 2' }}>
                    Notes:
                    <input 
                      type="text" 
                      value={item.details.notes}
                      onChange={(e) => handleUpdateItem(item.id, 'notes', e.target.value)}
                      placeholder="Add notes"
                      style={{ marginLeft: '5px', padding: '5px', width: '80%' }}
                    />
                </span>
            </div>
          </li>
        ))}
      </ul>

      <footer style={{ marginTop: '30px', textAlign: 'center',fontSize: '0.9em', color: '#555' }}>
        <p>Shopping List w/ Immer. Simple React app</p>
        </footer>


    </div>
  );
}

export default ShoppingListWithImmer;
