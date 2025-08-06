import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity } from 'react-native';
import RNPickerSelect from 'react-native-picker-select';
import Toast from 'react-native-toast-message';
import api from '../api/client';
import styles from '../theme/style';

export default function AddNoteScreen({ navigation }) {
  const [categories, setCategories] = useState([]);
  const [users, setUsers] = useState([]);

  const [categoryId, setCategoryId] = useState(null);
  const [assignedTo, setAssignedTo] = useState(null);
  const [content, setContent] = useState('');

  useEffect(() => {
    fetchCategories();
    fetchUsers();
  }, []);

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

      navigation.goBack();
    } catch (error) {
      console.log(error.response?.data || error.message);
      Toast.show({
        type: 'error',
        text1: 'Gagal menambahkan catatan',
        position: 'top'
      });
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Kategori</Text>
      <RNPickerSelect
        onValueChange={(value) => setCategoryId(value)}
        items={categories}
        placeholder={{ label: 'Pilih kategori...', value: null }}
        style={{
          inputIOS: styles.input,
          inputAndroid: styles.input
        }}
        value={categoryId}
      />

      <Text style={styles.label}>Assignee (Opsional)</Text>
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

      <Text style={styles.label}>Isi Catatan</Text>
      <TextInput
        style={[styles.input, { height: 120, textAlignVertical: 'top' }]}
        multiline
        value={content}
        onChangeText={setContent}
      />

      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Simpan</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
