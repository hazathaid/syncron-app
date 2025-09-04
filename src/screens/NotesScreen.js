import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRoute } from '@react-navigation/native';
import { format } from 'date-fns';
import { useEffect, useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import Toast from 'react-native-toast-message';
import api, { setAuthToken } from '../api/client';
import NoteCard from '../components/NoteCard';
import { useCategory } from '../contexts/CategoryContext';
import colors from '../theme/colors';
import styles from '../theme/style';



export default function NotesScreen({ navigation }) {
  const route = useRoute();
  const [notes, setNotes] = useState([]);
	const { activeCategory, setActiveCategory } = useCategory();
	const categories = [
    { key: 1, label: 'Private' },
    { key: 2, label: 'Penjemputan' },
    { key: 3, label: 'Order' }
  ];

useEffect(() => {
  const unsubscribe = navigation.addListener('focus', () => {
    if (route.params?.category_id) {
      setActiveCategory(route.params.category_id);
    }
  });

  return unsubscribe;
}, [navigation, route.params]);

useEffect(() => {
  if (activeCategory) {
    fetchNotes();
  }
}, [activeCategory]);
  
  const fetchNotes = async () => {
    try {
      const res = await api.get(`/notes?category=${activeCategory}`);
      setNotes(res.data);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem('authToken');
		
		Toast.show({
			type: 'success',
			text1: 'Logout Berhasil',
			position: 'top'
		});

    setAuthToken(null);
    navigation.replace('Login');
  };

	const handleMarkAsDone = async (id) => {
    try {
      await api.put(`/notes/${id}/done`);
      Toast.show({
        type: 'success',
        text1: 'Note marked as done',
        position: 'top'
      });
      fetchNotes();
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/notes/${id}`);
      Toast.show({
        type: 'success',
        text1: 'Note deleted',
        position: 'top'
      });
      fetchNotes();
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  return (
    <View style={styles.container}>
			<View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 }}>
				<Text style={styles.title}>My Notes</Text>
				<TouchableOpacity
          onPress={handleLogout}
          style={{
            backgroundColor: colors.grayLight,
						alignItems: 'center',
						justifyContent: 'center',
            paddingHorizontal: 12,
            paddingVertical: 3,
            borderRadius: 6
          }}
        >
          <Text style={{ color: colors.black, fontWeight: '600', lineHeight: 20 }}>Logout</Text>
        </TouchableOpacity>
			</View>
			<View style={{ flexDirection: 'row', marginBottom: 15 }}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat.key}
            onPress={() => setActiveCategory(cat.key)}
            style={{
              flex: 1,
              paddingVertical: 8,
              backgroundColor: activeCategory === cat.key ? colors.primary : colors.grayLight,
              borderRadius: 6,
              marginHorizontal: 3
            }}
          >
            <Text
              style={{
                color: activeCategory === cat.key ? colors.white : colors.black,
                textAlign: 'center',
                fontWeight: '600'
              }}
            >
              {cat.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <NoteCard title={format(new Date(item.created_at), 'dd MMM yyyy, HH:mm')} 
						id={item.id} 
						content={item.content} 
						status={item.status}
						isCreator={item.isCreator}
						onDone={handleMarkAsDone}
						onDelete={handleDelete}
            onPress={(id) => navigation.navigate('NoteDetail', { id })}
					/>
        )}
      />

      <TouchableOpacity
        style={[styles.button, { position: 'absolute', bottom: 20, right: 20, width: 60, height: 60, borderRadius: 30 }]}
        onPress={() =>
            navigation.navigate('AddNote', { category_id: activeCategory })
          }
      >
        <Text style={{ color: colors.white, fontSize: 28 }}>＋</Text>
      </TouchableOpacity>
    </View>
  );
}
