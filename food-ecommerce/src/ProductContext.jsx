import React, { createContext, useContext, useState } from "react";
import Mango from './assets/Mango.jpg'
import Apple from './assets/Apple.jpg'
import Pineapple from './assets/Pineapple.jpg'
import Papaya from './assets/Papaya.jpg'
import Grapes from './assets/Grapes.jpg'
import Strawberry from './assets/Strawberry.jpg'

import Spinach from './assets/Spinach.jpg'
import Broccoli from './assets/Broccoli.jpg'
import Pepper from './assets/Bell Pepper.jpg'
import Spring from './assets/Spring Onion.jpg'
import Eggplant from './assets/eggplant.jpg'

import P from './assets/pork.jpg'
import S from './assets/salmon.jpg'
import Sh from './assets/shrimps.jpg'
import C from './assets/chicken.jpg'
import L from './assets/lobster.jpg'
import La from './assets/lamb.jpg'

import eg from './assets/egg.jpg'
import mk from './assets/milk.jpg'
import yg from './assets/yougurt.jpg'
import cs from './assets/slice.jpg'
import bt from './assets/butter.jpg'
import ge from './assets/ghee.jpg'

import ap from './assets/ap.jpg'
import gt from './assets/gt.jpg'
import cw from './assets/cw.jpg'
import cc from './assets/cc.jpg'
import lj from './assets/lj.jpg'
import f from './assets/f.jpg'

import sg from './assets/sg.jpg'
import sl from './assets/sl.jpg'
import fl from './assets/fl.jpg'
import ot from './assets/ot.jpg'
import rc from './assets/rc.jpg'



export const CATEGORIES = {
  fruits: {
    name: "Fruits",
    data: [
      { id: 1, name: "Mango", price: 2.0, img: Mango, details: "Juicy ripe mango" },
      { id: 2, name: "Strawberry", price: 3.5, img: Strawberry, details: "Fresh strawberries" },
      { id: 3, name: "Pineapple", price: 2.5, img: Pineapple, details: "Tropical pineapple" },
      { id: 4, name: "Apple", price: 3, img: Apple, details: "Green Apple" },
      { id: 5, name: "Grapes", price: 3.5, img: Grapes, details: "Fresh Grapes" },
      { id: 6, name: "Papaya", price: 2.5, img: Papaya, details: "Juicy Papaya" }


    ]
  },
  vegetables: {
    name: "Vegetables",
    data: [
      { id: 7, name: "Spinach", price: 1.5, img: Spinach, details: "Fresh spinach leaves" },
      { id: 8, name: "Broccoli", price: 2.0, img: Broccoli, details: "Organic broccoli" },
      { id: 9, name: "Spring Onion", price: 2.0, img: Spring, details: "Fresh Spring Onion" },
      { id: 10, name: "Egg Plant", price: 2.0, img: Eggplant, details: "Aubergine" },
      { id: 11, name: "Bell Pepper", price: 1.8, img: Pepper, details: "Colorful bell peppers" }
    ]
  },
  meat: {
    name: "Meat",
    data: [
      { id: 12, name: "Pork Chops", price: 6.0, img: P, details: "Fresh pork chops" },
      { id: 13, name: "Salmon Fillet", price: 7, img: S, details: "Wild-caught salmon" },
      { id: 14, name: "Shrimps", price: 8, img: Sh, details: "Tiger Shrimps" },
      { id: 15, name: "Lobster", price: 10, img: L, details: "Wild-rock Lobster" },
      { id: 16, name: "Chicken Legs", price: 5, img: C, details: "Chicken" },
      { id: 17, name: "Lamb Leg", price: 12.0, img: La, details: "Tender lamb leg" }
    ]
  },
  dairy: {
    name: "Dairy & Eggs",
    data: [
      { id: 18, name: "Yogurt", price: 1.5, img: yg, details: "Organic yogurt" },
      { id: 19, name: "Butter", price: 2.5, img: bt, details: "Creamy butter" },
      { id: 20, name: "Milk", price: 2, img: mk, details: "Pastuarized Milk" },
      { id: 21, name: "Ghee", price: 2.5, img: ge, details: "Agmark Ghee" },
      { id: 22, name: "Egg", price: 3, img: eg, details: "Brownshell Eggs" },
      { id: 23, name: "Cheese Slices", price: 3.0, img: cs, details: "Cheddar slices" }
    ]
  },
  beverages: {
    name: "Beverages",
    data: [
      { id: 24, name: "Green Tea", price: 3.0, img: gt, details: "Organic green tea" },
      { id: 25, name: "Apple Juice", price: 2.5, img: ap, details: "100% natural" },
      { id: 26, name: "Coconut Water", price: 3.5, img: cw, details: "Refreshing drink" },
      { id: 32, name: "Coca Cola", price: 3.0, img: cc, details: "Soda Drink" },
      { id: 33, name: "Fanta", price: 2.5, img: f, details: "Soda Drink" },
      { id: 34, name: "Lime Juice", price: 3, img: lj, details: "Refreshing drink" }
    ]
  },
  groceries: {
    name: "Groceries",
    data: [
      { id: 27, name: "Oats", price: 4.0, img: ot, details: "Whole grain oats" },
      { id: 28, name: "Flour", price: 2.0, img:fl, details: "All-purpose flour" },
      { id: 29, name: "Rice", price: 2.0, img: rc, details: "Black Rice" },
      { id: 30, name: "Salt", price: 2.0, img: sl, details: "Ionized Salt" },
      { id: 31, name: "Sugar", price: 1.5, img: sg, details: "Refined sugar" }
    ]
  }
};

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id, change) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + change } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter((item) => item.id !== id));

  const clearCart = () => setCart([]);

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <ProductContext.Provider
      value={{
        CATEGORIES,
        cart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        total
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProductContext = () => useContext(ProductContext);
