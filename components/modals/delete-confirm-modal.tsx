import React from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Props Interface
interface DeleteConfirmModalProps {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({ visible, onClose, onConfirm }) => (
  <Modal visible={visible} animationType="fade" transparent={true}>
    <View style={styles.overlay}>
      <View style={styles.box}>
        <Text style={styles.title}>Delete Task?</Text>
        <Text style={styles.sub}>Are you sure? This cannot be undone.</Text>
        <View style={styles.row}>
          <TouchableOpacity style={styles.no} onPress={onClose}><Text style={styles.noText}>Keep</Text></TouchableOpacity>
          <TouchableOpacity style={styles.yes} onPress={onConfirm}><Text style={styles.white}>Delete</Text></TouchableOpacity>
        </View>
      </View>
    </View>
  </Modal>
);

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'center', alignItems: 'center' },
  box: { width: '80%', backgroundColor: 'white', borderRadius: 20, padding: 25, alignItems: 'center' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  sub: { color: '#636E72', marginBottom: 25, textAlign: 'center' },
  row: { flexDirection: 'row', justifyContent: 'space-between', width: '100%' },
  no: { flex: 0.45, padding: 12, borderRadius: 10, backgroundColor: '#F1F3F5', alignItems: 'center' },
  noText: { fontWeight: 'bold', color: '#495057' },
  yes: { flex: 0.45, padding: 12, borderRadius: 10, backgroundColor: '#FF5252', alignItems: 'center' },
  white: { color: 'white', fontWeight: 'bold' }
});