import { OJEG_ID } from '@env';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import RNPickerSelect from 'react-native-picker-select';
import Toast from 'react-native-toast-message';
import api from '../api/client';
import styles from '../theme/style';

export default function AddNoteScreen({ navigation, route }) {
  const [categories, setCategories] = useState([]);
  const [users, setUsers] = useState([]);
  const { category_id } = route.params || {};

  const [categoryId, setCategoryId] = useState(category_id || ''); 
  const [assignedTo, setAssignedTo] = useState(null);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false); 

  useEffect(() => {
    fetchCategories();
    fetchUsers();
  }, []);

  useEffect(() => {
    if (categoryId === 2) {
      setAssignedTo(OJEG_ID); // pastikan OJEG_ID sudah didefinisikan
    }
  }, [categoryId]);


  const fetchCategories = async () => {
    try {
      const res = await api.get('/categories');
      setCategories(res.data.map(cat => ({ label: cat.name, value: cat.id })));
    } catch (error) {
      console.log('Error fetching categories', error);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await api.get('/users');
      setUsers(res.data.map(u => ({ label: u.name, value: u.id })));
    } catch (error) {
      console.log('Error fetching users', error);
    }
  };

  const handleSave = async () => {
    if (!categoryId || !content.trim()) {
      Toast.show({
        type: 'error',
        text1: 'Form tidak lengkap',
        text2: 'Pilih kategori dan isi konten',
        position: 'top'
      });
      return;
    }

    try {
      setLoading(true); 
      const token = await AsyncStorage.getItem('authToken');
      await api.post('/notes', {
        category_id: categoryId,
        assigned_to: assignedTo || null,
        content
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      Toast.show({
        type: 'success',
        text1: 'Catatan berhasil ditambahkan',
        position: 'top'
      });

      navigation.navigate('Notes', { category_id: categoryId });
    } catch (error) {
      console.log(error.response?.data || error.message);
      Toast.show({
        type: 'error',
        text1: 'Gagal menambahkan catatan',
        position: 'top'
      });
    } finally {
      setLoading(false); 
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
        <Text style={[styles.label, { marginRight: 8 }]}>Kategori:</Text>
        <Text style={[styles.label, { fontSize: 16, fontWeight: 'bold', color: 'green' }]}>
          {categories.find(c => c.value === categoryId)?.label || '-'}
        </Text>
      </View>

      {categoryId === 3 && (
        <>
          <Text style={styles.label}>Assignee</Text>
          <RNPickerSelect
            onValueChange={(value) => setAssignedTo(value)}
            items={users}
            placeholder={{ label: 'Pilih assignee...', value: null }}
            style={{
              inputIOS: styles.input,
              inputAndroid: styles.input
            }}
            value={assignedTo}
          />
        </>
      )}

      {categoryId === 2 && (
        <>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
            <Text style={[styles.label, { marginRight: 8 }]}>Assignee:</Text>
            <Text style={[styles.label, { fontSize: 16, fontWeight: 'bold', color: 'green' }]}>
              OJEG
            </Text>
          </View>
        </>
      )}

      <Text style={styles.label}>Isi Catatan</Text>
      <TextInput
        style={[styles.input, { height: 120, textAlignVertical: 'top' }]}
        multiline
        value={content}
        onChangeText={setContent}
      />

      <TouchableOpacity style={styles.button} onPress={handleSave} disabled={loading}>
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Simpan</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}
