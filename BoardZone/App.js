import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Modal,
  SafeAreaView,
  Platform,
  Alert,
  Switch,
} from 'react-native';

const GAMES = [
  {
    id: '1',
    title: 'Колонизаторы',
    meta: '3–4 игрока • 60 мин',
    category: 'Стратегии',
    price: 2490,
    description: 'Стройте поселения, прокладывайте дороги и торгуйте ресурсами на острове Катан.',
    emoji: '🏝️',
  },
  {
    id: '2',
    title: 'Бункер',
    meta: '4–16 игроков • 45 мин',
    category: 'Карточные',
    price: 1890,
    description: 'Дискуссионная игра о выживании после катастрофы: докажите, что именно вы нужны в убежище.',
    emoji: '☢️',
  },
  {
    id: '3',
    title: 'Имаджинариум',
    meta: '4–7 игроков • 30 мин',
    category: 'Вечериночные',
    price: 1990,
    description: 'Придумывайте яркие ассоциации к сюрреалистичным иллюстрациям и угадывайте карты друзей.',
    emoji: '🦄',
  },
  {
    id: '4',
    title: 'Шерлок Холмс: Детектив',
    meta: '1–8 игроков • 90 мин',
    category: 'Детективы',
    price: 2790,
    description: 'Расследуйте запутанные преступления викторианского Лондона по газетам и картам города.',
    emoji: '🕵️',
  },
  {
    id: '5',
    title: 'Каркассон',
    meta: '2–5 игроков • 40 мин',
    category: 'Стратегии',
    price: 1790,
    description: 'Выкладывайте квадраты земель, захватывайте города, дороги и монастыри своими подданными.',
    emoji: '🏰',
  },
  {
    id: '6',
    title: 'Взрывные котята',
    meta: '2–5 игроков • 15 мин',
    category: 'Карточные',
    price: 1190,
    description: 'Быстрая и весёлая карточная рулетка с котиками, лазерами и обезвреживанием.',
    emoji: '💣',
  },
];

const CATEGORIES = ['Все', 'Стратегии', 'Вечериночные', 'Карточные', 'Детективы'];

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Все');
  const [cart, setCart] = useState([]);
  const [cartModalVisible, setCartModalVisible] = useState(false);
  const [promoInput, setPromoInput] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [deliveryType, setDeliveryType] = useState('Доставка');
  const [address, setAddress] = useState('ул. Пушкина, 10, кв. 15');
  const [paymentMethod, setPaymentMethod] = useState('Картой онлайн');
  const [orders, setOrders] = useState([]);
  const [ordersModalVisible, setOrdersModalVisible] = useState(false);
  const [profileModalVisible, setProfileModalVisible] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [phoneInput, setPhoneInput] = useState('+7 (999) 123-45-67');
  const [smsSent, setSmsSent] = useState(false);
  const [codeInput, setCodeInput] = useState('');
  const [codeError, setCodeError] = useState('');
  const [timer, setTimer] = useState(0);
  const [profileTab, setProfileTab] = useState('Мои данные');
  const [userData, setUserData] = useState({
    firstName: 'Алексей',
    lastName: 'Гафуров',
    phone: '+7 (999) 123-45-67',
    email: 'alex.gamer@mail.ru',
  });
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [savedAddresses, setSavedAddresses] = useState([
    { id: 'a1', text: 'ул. Пушкина, 10, кв. 15', isPrimary: true },
    { id: 'a2', text: 'пр. Ленина, 42, офис 12', isPrimary: false },
  ]);
  const [newAddressInput, setNewAddressInput] = useState('');
  const [smsNotify, setSmsNotify] = useState(true);
  const [pushNotify, setPushNotify] = useState(true);

  useEffect(() => {
    if (timer <= 0) return;
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const showAlert = (title, message) => {
    if (Platform.OS === 'web') {
      window.alert(message ? `${title}\n${message}` : title);
    } else {
      Alert.alert(title, message);
    }
  };

  const filteredGames = GAMES.filter((game) => {
    const matchesCat = selectedCategory === 'Все' || game.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      q === '' ||
      game.title.toLowerCase().includes(q) ||
      game.description.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const addToCart = (game) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === game.id);
      if (existing) {
        return prev.map((item) =>
          item.id === game.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...game, qty: 1 }];
    });
  };

  const changeQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const finalTotal = discountApplied ? Math.round(subtotal * 0.8) : subtotal;

  const handleApplyPromo = () => {
    if (promoInput.trim().toUpperCase() === 'PLAY20') {
      setDiscountApplied(true);
      showAlert('Скидка 20% применена!');
    } else {
      showAlert('Неверный промокод', 'Попробуйте промокод PLAY20');
    }
  };

  const handleConfirmOrder = () => {
    if (cart.length === 0) return;
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const newOrder = {
      id: `#${randomNum}`,
      date: new Date().toLocaleDateString('ru-RU'),
      status: 'Комплектуется',
      items: [...cart],
      address: deliveryType === 'Самовывоз' ? 'Самовывоз из клуба (ул. Мира, 5)' : address,
      total: finalTotal,
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setDiscountApplied(false);
    setPromoInput('');
    setCartModalVisible(false);
    setOrdersModalVisible(true);
  };

  const handleSendSms = () => {
    setSmsSent(true);
    setCodeError('');
    setTimer(60);
    showAlert('SMS отправлено', 'Введите тестовый код: 1234');
  };

  const handleVerifyCode = () => {
    if (codeInput.trim() === '1234') {
      setIsLoggedIn(true);
      setCodeError('');
    } else {
      setCodeError('Неверный код, попробуйте ещё');
    }
  };

  const handleSetPrimaryAddress = (id) => {
    setSavedAddresses((prev) =>
      prev.map((a) => {
        const primary = a.id === id;
        if (primary) setAddress(a.text);
        return { ...a, isPrimary: primary };
      })
    );
  };

  const handleAddAddress = () => {
    if (!newAddressInput.trim()) return;
    setSavedAddresses((prev) => [
      ...prev,
      { id: Date.now().toString(), text: newAddressInput.trim(), isPrimary: false },
    ]);
    setNewAddressInput('');
  };

  const handleRepeatOrder = (order) => {
    setCart(order.items.map((i) => ({ ...i })));
    setProfileModalVisible(false);
    setCartModalVisible(true);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>BoardZone</Text>
          <Text style={styles.subHeader}>Доставка: {address} • 45 мин</Text>
        </View>
        <View style={styles.headerButtons}>
          <TouchableOpacity style={styles.headerBtn} onPress={() => setProfileModalVisible(true)}>
            <Text style={styles.headerBtnText}>
              {isLoggedIn ? userData.firstName : 'Личный кабинет'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerBtn} onPress={() => setOrdersModalVisible(true)}>
            <Text style={styles.headerBtnText}>Заказы ({orders.length})</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.cartHeaderBtn} onPress={() => setCartModalVisible(true)}>
            <Text style={styles.cartHeaderBtnText}>
              Корзина ({totalItems}) • {finalTotal} ₽
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>Скидка 20% на первый заказ в BoardZone</Text>
          <Text style={styles.bannerSub}>Введите промокод PLAY20 в корзине</Text>
        </View>

        <TextInput
          style={styles.searchInput}
          placeholder="Поиск игр по названию или описанию..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesRow}>
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <TouchableOpacity
                key={cat}
                style={[styles.catChip, active && styles.catChipActive]}
                onPress={() => setSelectedCategory(cat)}
              >
                <Text style={[styles.catChipText, active && styles.catChipTextActive]}>{cat}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={styles.grid}>
          {filteredGames.map((game) => (
            <View key={game.id} style={styles.card}>
              <View style={styles.cardImageBox}>
                <Text style={styles.cardEmoji}>{game.emoji}</Text>
              </View>
              <View style={styles.cardBody}>
                <Text style={styles.cardTitle}>
                  {game.title} ({game.meta})
                </Text>
                <Text style={styles.cardDesc} numberOfLines={2}>
                  {game.description}
                </Text>
                <View style={styles.cardFooter}>
                  <Text style={styles.cardPrice}>{game.price} ₽</Text>
                  <TouchableOpacity style={styles.addBtn} onPress={() => addToCart(game)}>
                    <Text style={styles.addBtnText}>В корзину</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      <Modal visible={cartModalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Корзина</Text>
              <TouchableOpacity onPress={() => setCartModalVisible(false)}>
                <Text style={styles.closeBtn}>×</Text>
              </TouchableOpacity>
            </View>
            <ScrollView style={{ maxHeight: 450 }}>
              {cart.length === 0 ? (
                <Text style={styles.emptyText}>Корзина пока пуста</Text>
              ) : (
                cart.map((item) => (
                  <View key={item.id} style={styles.cartRow}>
                    <Text style={styles.cartItemName}>
                      {item.title} ({item.price} ₽)
                    </Text>
                    <View style={styles.qtyControls}>
                      <TouchableOpacity style={styles.qtyBtn} onPress={() => changeQty(item.id, -1)}>
                        <Text style={styles.qtyBtnText}>-</Text>
                      </TouchableOpacity>
                      <Text style={styles.qtyValue}>{item.qty}</Text>
                      <TouchableOpacity style={styles.qtyBtn} onPress={() => changeQty(item.id, 1)}>
                        <Text style={styles.qtyBtnText}>+</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))
              )}

              <View style={styles.promoRow}>
                <TextInput
                  style={styles.promoInput}
                  placeholder="Промокод (PLAY20)"
                  value={promoInput}
                  onChangeText={setPromoInput}
                />
                <TouchableOpacity style={styles.okBtn} onPress={handleApplyPromo}>
                  <Text style={styles.okBtnText}>ОК</Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.sectionLabel}>Получение:</Text>
              <View style={styles.switchRow}>
                {['Доставка', 'Самовывоз'].map((mode) => (
                  <TouchableOpacity
                    key={mode}
                    style={[styles.pillBtn, deliveryType === mode && styles.pillBtnActive]}
                    onPress={() => setDeliveryType(mode)}
                  >
                    <Text style={[styles.pillBtnText, deliveryType === mode && styles.pillBtnTextActive]}>
                      {mode}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {deliveryType === 'Доставка' && (
                <TextInput
                  style={styles.addressInput}
                  value={address}
                  onChangeText={setAddress}
                  placeholder="Адрес доставки"
                />
              )}

              <Text style={styles.sectionLabel}>Оплата:</Text>
              <View style={styles.switchRow}>
                {['Картой онлайн', 'Наличными'].map((method) => (
                  <TouchableOpacity
                    key={method}
                    style={[styles.pillBtn, paymentMethod === method && styles.pillBtnActive]}
                    onPress={() => setPaymentMethod(method)}
                  >
                    <Text style={[styles.pillBtnText, paymentMethod === method && styles.pillBtnTextActive]}>
                      {method}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.totalText}>
                Итого: {finalTotal} ₽ {discountApplied ? '(со скидкой 20%)' : ''}
              </Text>

              <TouchableOpacity style={styles.primaryActionBtn} onPress={handleConfirmOrder}>
                <Text style={styles.primaryActionBtnText}>Подтвердить заказ</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>

      <Modal visible={ordersModalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Мои заказы</Text>
              <TouchableOpacity onPress={() => setOrdersModalVisible(false)}>
                <Text style={styles.closeBtn}>×</Text>
              </TouchableOpacity>
            </View>
            <ScrollView style={{ maxHeight: 400 }}>
              {orders.length === 0 ? (
                <Text style={styles.emptyText}>У вас пока нет оформленных заказов</Text>
              ) : (
                orders.map((order) => (
                  <View key={order.id} style={styles.orderCard}>
                    <View style={styles.orderTopRow}>
                      <Text style={styles.orderId}>Заказ {order.id}</Text>
                      <Text style={styles.orderStatus}>{order.status}</Text>
                    </View>
                    <Text style={styles.orderItemsText}>
                      {order.items.map((i) => `${i.title} ×${i.qty}`).join(', ')}
                    </Text>
                    <Text style={styles.orderMetaText}>
                      Адрес: {order.address} • Итого: {order.total} ₽
                    </Text>
                  </View>
                ))
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>

      <Modal visible={profileModalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalBox, { width: 520 }]}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Личный кабинет</Text>
              <TouchableOpacity onPress={() => setProfileModalVisible(false)}>
                <Text style={styles.closeBtn}>×</Text>
              </TouchableOpacity>
            </View>

            {!isLoggedIn ? (
              <View>
                <Text style={styles.sectionLabel}>Вход по номеру телефона</Text>
                <TextInput
                  style={styles.addressInput}
                  value={phoneInput}
                  onChangeText={setPhoneInput}
                  placeholder="+7 (XXX) XXX-XX-XX"
                />
                <TouchableOpacity
                  style={[styles.primaryActionBtn, timer > 0 && { opacity: 0.6 }]}
                  disabled={timer > 0}
                  onPress={handleSendSms}
                >
                  <Text style={styles.primaryActionBtnText}>
                    {timer > 0 ? `Повторно через ${timer} сек` : 'Получить код'}
                  </Text>
                </TouchableOpacity>
                {smsSent && (
                  <View style={{ marginTop: 14 }}>
                    <TextInput
                      style={styles.addressInput}
                      value={codeInput}
                      onChangeText={setCodeInput}
                      placeholder="Введите 4-значный код (1234)"
                      keyboardType="numeric"
                    />
                    {codeError ? <Text style={{ color: '#DC2626', marginBottom: 8 }}>{codeError}</Text> : null}
                    <TouchableOpacity style={styles.primaryActionBtn} onPress={handleVerifyCode}>
                      <Text style={styles.primaryActionBtnText}>Войти</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            ) : (
              <ScrollView style={{ maxHeight: 450 }}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
                  {['Мои данные', 'Мои адреса', 'История заказов', 'Промокоды', 'Уведомления'].map((tab) => (
                    <TouchableOpacity
                      key={tab}
                      style={[styles.catChip, profileTab === tab && styles.catChipActive]}
                      onPress={() => setProfileTab(tab)}
                    >
                      <Text style={[styles.catChipText, profileTab === tab && styles.catChipTextActive]}>
                        {tab}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>

                {profileTab === 'Мои данные' && (
                  <View>
                    <TextInput
                      style={styles.addressInput}
                      editable={isEditingProfile}
                      value={userData.firstName}
                      onChangeText={(t) => setUserData({ ...userData, firstName: t })}
                    />
                    <TextInput
                      style={styles.addressInput}
                      editable={isEditingProfile}
                      value={userData.lastName}
                      onChangeText={(t) => setUserData({ ...userData, lastName: t })}
                    />
                    <TextInput
                      style={styles.addressInput}
                      editable={isEditingProfile}
                      value={userData.phone}
                      onChangeText={(t) => setUserData({ ...userData, phone: t })}
                    />
                    <TextInput
                      style={styles.addressInput}
                      editable={isEditingProfile}
                      value={userData.email}
                      onChangeText={(t) => setUserData({ ...userData, email: t })}
                    />
                    <TouchableOpacity style={styles.okBtn} onPress={() => setIsEditingProfile(!isEditingProfile)}>
                      <Text style={styles.okBtnText}>{isEditingProfile ? 'Сохранить' : 'Редактировать'}</Text>
                    </TouchableOpacity>
                  </View>
                )}

                {profileTab === 'Мои адреса' && (
                  <View>
                    {savedAddresses.map((addr) => (
                      <View key={addr.id} style={styles.cartRow}>
                        <Text style={{ flex: 1 }}>
                          {addr.text} {addr.isPrimary ? '(Основной)' : ''}
                        </Text>
                        {!addr.isPrimary && (
                          <TouchableOpacity style={styles.okBtn} onPress={() => handleSetPrimaryAddress(addr.id)}>
                            <Text style={styles.okBtnText}>Сделать основным</Text>
                          </TouchableOpacity>
                        )}
                      </View>
                    ))}
                    <View style={styles.promoRow}>
                      <TextInput
                        style={styles.promoInput}
                        placeholder="Новый адрес"
                        value={newAddressInput}
                        onChangeText={setNewAddressInput}
                      />
                      <TouchableOpacity style={styles.okBtn} onPress={handleAddAddress}>
                        <Text style={styles.okBtnText}>Добавить адрес</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                )}

                {profileTab === 'История заказов' && (
                  <View>
                    {orders.length === 0 ? (
                      <Text style={styles.emptyText}>История заказов пуста</Text>
                    ) : (
                      orders.map((ord) => (
                        <View key={ord.id} style={styles.orderCard}>
                          <Text style={styles.orderId}>
                            Заказ {ord.id} от {ord.date} • {ord.status}
                          </Text>
                          <Text style={styles.orderItemsText}>
                            {ord.items.map((i) => `${i.title} ×${i.qty}`).join(', ')}
                          </Text>
                          <Text style={styles.orderMetaText}>Сумма: {ord.total} ₽</Text>
                          <TouchableOpacity
                            style={[styles.okBtn, { marginTop: 8, alignSelf: 'flex-start' }]}
                            onPress={() => handleRepeatOrder(ord)}
                          >
                            <Text style={styles.okBtnText}>Повторить заказ</Text>
                          </TouchableOpacity>
                        </View>
                      ))
                    )}
                  </View>
                )}

                {profileTab === 'Промокоды' && (
                  <View style={styles.cartRow}>
                    <Text>PLAY20 — скидка 20% на первый заказ</Text>
                    <TouchableOpacity
                      style={styles.okBtn}
                      onPress={() => {
                        setDiscountApplied(true);
                        setProfileModalVisible(false);
                        setCartModalVisible(true);
                      }}
                    >
                      <Text style={styles.okBtnText}>Применить</Text>
                    </TouchableOpacity>
                  </View>
                )}

                {profileTab === 'Уведомления' && (
                  <View>
                    <View style={styles.cartRow}>
                      <Text>SMS-уведомления о статусах заказов</Text>
                      <Switch value={smsNotify} onValueChange={setSmsNotify} />
                    </View>
                    <View style={styles.cartRow}>
                      <Text>Push-уведомления</Text>
                      <Switch value={pushNotify} onValueChange={setPushNotify} />
                    </View>
                  </View>
                )}

                <TouchableOpacity
                  style={[styles.pillBtn, { marginTop: 18, alignSelf: 'center' }]}
                  onPress={() => {
                    setIsLoggedIn(false);
                    setSmsSent(false);
                    setCodeInput('');
                  }}
                >
                  <Text style={styles.pillBtnText}>Выйти</Text>
                </TouchableOpacity>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F3F4F6' },
  header: { backgroundColor: '#FFFFFF', paddingHorizontal: 24, paddingVertical: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#E5E7EB', flexWrap: 'wrap', gap: 10 },
  logo: { fontSize: 22, fontWeight: '800', color: '#4F46E5' },
  subHeader: { fontSize: 13, color: '#6B7280', marginTop: 2 },
  headerButtons: { flexDirection: 'row', alignItems: 'center', gap: 10, flexWrap: 'wrap' },
  headerBtn: { backgroundColor: '#F3F4F6', paddingHorizontal: 14, paddingVertical: 9, borderRadius: 10 },
  headerBtnText: { fontSize: 14, fontWeight: '600', color: '#111827' },
  cartHeaderBtn: { backgroundColor: '#4F46E5', paddingHorizontal: 16, paddingVertical: 9, borderRadius: 10 },
  cartHeaderBtnText: { fontSize: 14, fontWeight: '700', color: '#FFFFFF' },
  container: { maxWidth: 1100, width: '100%', alignSelf: 'center', padding: 20 },
  banner: { backgroundColor: '#4F46E5', borderRadius: 16, padding: 20, marginBottom: 16 },
  bannerTitle: { color: '#FFFFFF', fontSize: 19, fontWeight: '700' },
  bannerSub: { color: '#E0E7FF', fontSize: 14, marginTop: 4 },
  searchInput: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#D1D5DB', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12, fontSize: 15, marginBottom: 14 },
  categoriesRow: { flexDirection: 'row', marginBottom: 18 },
  catChip: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#D1D5DB', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, marginRight: 8 },
  catChipActive: { backgroundColor: '#4F46E5', borderColor: '#4F46E5' },
  catChipText: { fontSize: 14, fontWeight: '600', color: '#374151' },
  catChipTextActive: { color: '#FFFFFF' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, width: 330, overflow: 'hidden', borderWidth: 1, borderColor: '#E5E7EB' },
  cardImageBox: { height: 130, backgroundColor: '#EEF2FF', alignItems: 'center', justifyContent: 'center' },
  cardEmoji: { fontSize: 54 },
  cardBody: { padding: 16 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#111827', marginBottom: 6 },
  cardDesc: { fontSize: 13, color: '#6B7280', lineHeight: 18, marginBottom: 14 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardPrice: { fontSize: 18, fontWeight: '800', color: '#111827' },
  addBtn: { backgroundColor: '#4F46E5', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10 },
  addBtnText: { color: '#FFFFFF', fontWeight: '600', fontSize: 14 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(17, 24, 39, 0.55)', justifyContent: 'center', alignItems: 'center', padding: 16 },
  modalBox: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 22, width: 460, maxWidth: '100%' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, borderBottomWidth: 1, borderBottomColor: '#E5E7EB', paddingBottom: 10 },
  modalTitle: { fontSize: 19, fontWeight: '700', color: '#111827' },
  closeBtn: { fontSize: 26, color: '#6B7280', lineHeight: 26 },
  emptyText: { textAlign: 'center', color: '#6B7280', marginVertical: 20, fontSize: 15 },
  cartRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  cartItemName: { fontSize: 14, fontWeight: '600', color: '#111827', flex: 1 },
  qtyControls: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  qtyBtn: { backgroundColor: '#E5E7EB', width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  qtyBtnText: { fontSize: 16, fontWeight: '700' },
  qtyValue: { fontSize: 15, fontWeight: '700' },
  promoRow: { flexDirection: 'row', gap: 8, marginTop: 14 },
  promoInput: { flex: 1, borderWidth: 1, borderColor: '#D1D5DB', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8, fontSize: 14 },
  okBtn: { backgroundColor: '#111827', paddingHorizontal: 16, paddingVertical: 9, borderRadius: 10, justifyContent: 'center' },
  okBtnText: { color: '#FFFFFF', fontWeight: '600', fontSize: 13 },
  sectionLabel: { fontSize: 14, fontWeight: '700', color: '#374151', marginTop: 14, marginBottom: 6 },
  switchRow: { flexDirection: 'row', gap: 8, marginBottom: 8 },
  pillBtn: { borderWidth: 1, borderColor: '#D1D5DB', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10, backgroundColor: '#F9FAFB' },
  pillBtnActive: { backgroundColor: '#EEF2FF', borderColor: '#4F46E5' },
  pillBtnText: { fontSize: 13, fontWeight: '600', color: '#374151' },
  pillBtnTextActive: { color: '#4F46E5' },
  addressInput: { borderWidth: 1, borderColor: '#D1D5DB', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 9, fontSize: 14, marginBottom: 8 },
  totalText: { fontSize: 17, fontWeight: '800', color: '#111827', marginTop: 12, marginBottom: 12 },
  primaryActionBtn: { backgroundColor: '#4F46E5', paddingVertical: 12, borderRadius: 12, alignItems: 'center' },
  primaryActionBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  orderCard: { backgroundColor: '#F9FAFB', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 12, padding: 14, marginBottom: 10 },
  orderTopRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  orderId: { fontSize: 15, fontWeight: '700', color: '#111827' },
  orderStatus: { fontSize: 13, fontWeight: '700', color: '#059669' },
  orderItemsText: { fontSize: 14, color: '#374151', marginBottom: 4 },
  orderMetaText: { fontSize: 13, color: '#6B7280' },
});
