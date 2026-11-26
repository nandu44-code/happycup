export type MenuItem = { name: string; description: string; price: string; tag?: string; image: string };
export const categories = ['Coffee', 'Breakfast', 'Small plates', 'Sweet things'] as const;
export const menu: Record<(typeof categories)[number], MenuItem[]> = {
  Coffee: [
    { name: 'Flat white', description: 'Double espresso, silky steamed milk.', price: '₹180', tag: 'House favourite', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85' },
    { name: 'Honey oat latte', description: 'Espresso, oat milk and a little wild honey.', price: '₹220', image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=900&q=85' },
    { name: 'Iced mocha', description: 'Chilled espresso with dark chocolate.', price: '₹240', image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=85' },
  ],
  Breakfast: [
    { name: 'Sunshine toast', description: 'Sourdough, smashed avocado and chilli oil.', price: '₹280', image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=85' },
    { name: 'Berry pancakes', description: 'Fluffy stacks, seasonal berries and maple.', price: '₹320', tag: 'Weekend pick', image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=900&q=85' },
  ],
  'Small plates': [
    { name: 'Garden sandwich', description: 'Grilled vegetables, greens and herbed cream.', price: '₹260', image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=85' },
    { name: 'Crispy potato bites', description: 'Golden potatoes with a bright house dip.', price: '₹190', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85' },
  ],
  'Sweet things': [
    { name: 'Basque cheesecake', description: 'Caramelised top, soft and creamy centre.', price: '₹260', tag: 'Baked in-house', image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=85' },
    { name: 'Chocolate brownie', description: 'Deep cocoa, toasted nuts, warm comfort.', price: '₹180', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85' },
  ],
};
