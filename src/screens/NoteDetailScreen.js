import { useRoute } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import api from '../api/client';
import colors from '../theme/colors';

export default function NoteDetailScreen() {
  const route = useRoute();
  const { id } = route.params;
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await api.get(`/notes/${id}`);
        setNote(res.data);
      } catch (error) {
        console.log(error.response?.data || error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchNote();
  }, [id]);

  if (loading) {
    return <ActivityIndicator size="large" color={colors.primary} style={{ flex: 1 }} />;
  }

  if (!note) {
    return <Text style={{ textAlign: 'center', marginTop: 20 }}>Note not found</Text>;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.date}>
        {new Date(note.created_at).toLocaleString()}
      </Text>
      <Text style={styles.content}>{note.content}</Text>
      {note.assigned_to && (
        <Text style={styles.content}>Assignee: {note.assignee?.name}</Text>
      )}
      <Text
        style={[
          styles.status,
          note.status === 'done' ? styles.done : styles.pending,
        ]}
      >
        {note.status}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: colors.white },
  date: { fontSize: 14, color: colors.gray, marginBottom: 10 },
  content: { fontSize: 18, fontWeight: '600', marginBottom: 10 },
  status: {
    fontSize: 14,
    fontWeight: '600',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 6,
    alignSelf: 'flex-start',
    textTransform: 'capitalize'
  },
  pending: { backgroundColor: '#fef9c3', color: '#854d0e' },
  done: { backgroundColor: '#dcfce7', color: '#166534' }
});
