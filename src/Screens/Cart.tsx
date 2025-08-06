import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

const Cart = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Your Cart</Text>

      <ScrollView style={styles.scrollArea} showsVerticalScrollIndicator={false}>
        {/* Cart Item 1 */}
        <View style={styles.itemCard}>
          <View style={styles.itemContent}>
            <Text style={styles.itemTitle}>Eiffel Tower Tickets</Text>
            <Text style={styles.itemSub}>2 Adults • Date: 20 Aug</Text>
            <Text style={styles.itemPrice}>$60.00</Text>
          </View>
        </View>

        {/* Cart Item 2 */}
        <View style={styles.itemCard}>
          <View style={styles.itemContent}>
            <Text style={styles.itemTitle}>Grand Canyon Tour</Text>
            <Text style={styles.itemSub}>1 Adult • Date: 25 Aug</Text>
            <Text style={styles.itemPrice}>$45.00</Text>
          </View>
        </View>

        {/* Cart Item 3 */}
        <View style={styles.itemCard}>
          <View style={styles.itemContent}>
            <Text style={styles.itemTitle}>Museum Entry Pass</Text>
            <Text style={styles.itemSub}>2 Adults • Date: 30 Aug</Text>
            <Text style={styles.itemPrice}>$30.00</Text>
          </View>
        </View>
      </ScrollView>

      {/* Total and Checkout */}
      <View style={styles.footer}>
        <Text style={styles.totalText}>Total: $135.00</Text>
        <TouchableOpacity style={styles.checkoutButton}>
          <Text style={styles.checkoutText}>Proceed to Checkout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default Cart;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 20,
  },
  scrollArea: {
    flex: 1,
  },
  itemCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 1,
  },
  itemContent: {},
  itemTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  itemSub: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  itemPrice: {
    fontSize: 16,
    color: '#10B981',
    fontWeight: '600',
    marginTop: 8,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingVertical: 20,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
  },
  totalText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 12,
  },
  checkoutButton: {
    backgroundColor: '#2563EB',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  checkoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
