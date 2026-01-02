import { Priority, Status } from '@/components/task-item';
import React from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

// Props Interface
interface AddTaskModalProps {
  visible: boolean;
  isEditing: boolean;
  taskText: string;
  assignedTo: string;
  priority: Priority;
  status: Status;
  onTextChange: (text: string) => void;
  onAssigneeChange: (text: string) => void;
  setPriority: (p: Priority) => void;
  setStatus: (s: Status) => void;
  onClose: () => void;
  onSave: () => void;
}

export const AddTaskModal: React.FC<AddTaskModalProps> = (props) => (
  <Modal visible={props.visible} animationType="slide" transparent={true}>
    <Pressable style={styles.overlay} onPress={props.onClose}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.content}>
        <Pressable style={styles.inner}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.title}>{props.isEditing ? 'Edit Task' : 'New Task'}</Text>
            
            <Text style={styles.label}>Description</Text>
            <TextInput style={styles.input} placeholder="Task description..." value={props.taskText} onChangeText={props.onTextChange} />

            <Text style={styles.label}>Assignee</Text>
            <TextInput style={styles.input} placeholder="Name..." value={props.assignedTo} onChangeText={props.onAssigneeChange} />

            <Text style={styles.label}>Priority</Text>
            <View style={styles.row}>
              {(['Low', 'Medium', 'High'] as Priority[]).map(p => (
                <TouchableOpacity key={p} onPress={() => props.setPriority(p)} style={[styles.chip, props.priority === p && styles.selectedChip]}>
                  <Text style={[styles.chipText, props.priority === p && styles.whiteText]}>{p}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.label}>Status</Text>
            <View style={styles.row}>
              {(['Todo', 'In Progress', 'In Review'] as Status[]).map(s => (
                <TouchableOpacity key={s} onPress={() => props.setStatus(s)} style={[styles.chip, props.status === s && styles.selectedChip]}>
                  <Text style={[styles.chipText, props.status === s && styles.whiteText]}>{s}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.actions}>
              <TouchableOpacity style={styles.cancel} onPress={props.onClose}><Text>Cancel</Text></TouchableOpacity>
              <TouchableOpacity style={styles.add} onPress={props.onSave}>
                <Text style={styles.whiteText}>{props.isEditing ? 'Update Task' : 'Add Task'}</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </Pressable>
      </KeyboardAvoidingView>
    </Pressable>
  </Modal>
);

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  content: { backgroundColor: 'white', borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 25, maxHeight: '85%' },
  inner: { width: '100%' },
  title: { fontSize: 24, fontWeight: '900', marginBottom: 20 },
  label: { fontSize: 12, fontWeight: '800', color: '#636E72', marginBottom: 8, textTransform: 'uppercase' },
  input: { backgroundColor: '#F8F9FA', padding: 15, borderRadius: 12, marginBottom: 20, borderWidth: 1, borderColor: '#E1E5EA' },
  row: { flexDirection: 'row', marginBottom: 20 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: '#F1F3F5', marginRight: 8 },
  selectedChip: { backgroundColor: '#007AFF' },
  chipText: { fontSize: 12, fontWeight: '700', color: '#495057' },
  whiteText: { color: '#FFF', fontWeight: 'bold' },
  actions: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10, paddingBottom: 20 },
  cancel: { flex: 0.45, padding: 16, alignItems: 'center', borderRadius: 14, backgroundColor: '#F1F3F5' },
  add: { flex: 0.45, padding: 16, alignItems: 'center', borderRadius: 14, backgroundColor: '#007AFF' }
});