import AsyncStorage from '@react-native-async-storage/async-storage';

// ================= USER SESSION =================

export const saveUser = async (user) => {
  try {
    await AsyncStorage.setItem('USER_SESSION', JSON.stringify(user));
  } catch (error) {
    console.log(error);
  }
};

export const getUser = async () => {
  try {
    const data = await AsyncStorage.getItem('USER_SESSION');
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.log(error);
    return null;
  }
};

export const removeUser = async () => {
  try {
    await AsyncStorage.removeItem('USER_SESSION');
  } catch (error) {
    console.log(error);
  }
};

// ================= PRODUCTS =================

export const saveProducts = async (products) => {
  try {
    await AsyncStorage.setItem(
      'PRODUCTS',
      JSON.stringify(products)
    );
  } catch (error) {
    console.log(error);
  }
};

export const getProducts = async () => {
  try {
    const data = await AsyncStorage.getItem('PRODUCTS');
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.log(error);
    return [];
  }
};

// ================= CART =================

export const saveCart = async (cart) => {
  try {
    await AsyncStorage.setItem(
      'CART',
      JSON.stringify(cart)
    );
  } catch (error) {
    console.log(error);
  }
};

export const getCart = async () => {
  try {
    const data = await AsyncStorage.getItem('CART');
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.log(error);
    return [];
  }
};

// ================= HISTORY =================

export const saveHistory = async (history) => {
  try {
    await AsyncStorage.setItem(
      'HISTORY',
      JSON.stringify(history)
    );
  } catch (error) {
    console.log(error);
  }
};

export const getHistory = async () => {
  try {
    const data = await AsyncStorage.getItem('HISTORY');
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.log(error);
    return [];
  }
};

// ================= CLEAR =================

export const clearAll = async () => {
  try {
    await AsyncStorage.clear();
  } catch (error) {
    console.log(error);
  }
};