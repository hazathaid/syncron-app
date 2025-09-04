import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import colors from '../theme/colors';

export default function NoteCard({ id, title, content, status, isCreator, onDone, onDelete, onPress }) {
	const confirmDelete = () => {
    Alert.alert(
      'Delete Note',
      'Are you sure you want to delete this note?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', onPress: () => onDelete(id), style: 'destructive' }
      ]
    );
  };

  return (
    <View style={styles.card}>
      <TouchableOpacity onPress={() => onPress(id)}>
        <Text style={styles.content}>{title}</Text>
        <Text style={styles.title}>{content}</Text>
        <Text style={[styles.status, status === 'done' ? styles.done : styles.pending]}>
          {status}
        </Text>
      </TouchableOpacity>

			<View style={styles.actions}>
        {status !== 'done' && (
          <TouchableOpacity style={styles.doneBtn} onPress={() => onDone(id)}>
            <Text style={styles.btnText}>✓</Text>
          </TouchableOpacity>
        )}
				{isCreator && (
					<TouchableOpacity style={styles.deleteBtn} onPress={confirmDelete}>
						<Text style={styles.btnText}>🗑</Text>
					</TouchableOpacity>
				)}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 8,
    padding: 15,
    marginBottom: 12,
    boxShadow: '0px 2px 3.84px rgba(0,0,0,0.25)',
    elevation: 2
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
    color: colors.black
  },
  content: {
    fontSize: 14,
    color: colors.gray,
    marginBottom: 8
  },
  status: {
    fontSize: 12,
    fontWeight: '600',
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 6,
    alignSelf: 'flex-start',
    textTransform: 'capitalize'
  },
  pending: {
    backgroundColor: '#fef9c3',
    color: '#854d0e'
  },
  done: {
    backgroundColor: '#dcfce7',
    color: '#166534'
  },
	actions: { flexDirection: 'row', alignItems: 'center' },
  doneBtn: {
    backgroundColor: 'green',
    padding: 6,
    borderRadius: 6,
    marginRight: 6
  },
  deleteBtn: {
    backgroundColor: 'red',
    padding: 6,
    borderRadius: 6
  },
  btnText: { color: 'white', fontWeight: 'bold' }

});
