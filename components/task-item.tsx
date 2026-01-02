import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Types and TaskItem Component
export type Priority = 'Low' | 'Medium' | 'High';
export type Status = 'Todo' | 'In Progress' | 'In Review';

// Task Interface
export interface Task {
  id: string;
  text: string;
  assignedTo: string;
  completed: boolean;
  priority: Priority;
  status: Status;
}
// TaskItem Props
interface TaskItemProps extends Task {
  onToggle: () => void;
  onDelete: () => void;
  onEdit: () => void;
}

// TaskItem Component
export const TaskItem: React.FC<TaskItemProps> = ({ 
  text, assignedTo, completed, priority, status, onToggle, onDelete, onEdit 
}) => {
  const getPriorityColor = () => {
    switch(priority) {
      case 'High': return '#FF5252';
      case 'Medium': return '#FFB142';
      case 'Low': return '#2ECC71';
      default: return '#888';
    }
  };

  return (
    <View style={styles.item}>
        {/* Left Side: Toggle and Task Info */}
      <TouchableOpacity style={styles.leftContainer} onPress={onToggle}>
        <View style={[styles.circle, completed && styles.circleChecked]} />
        <View style={styles.content}>
          <Text style={[styles.itemText, completed && styles.completedText]}>{text}</Text>
          <Text style={styles.assigneeText}>Assignee: {assignedTo}</Text>
          
          <View style={styles.badgeRow}>
            <View style={[styles.badge, { backgroundColor: getPriorityColor() }]}>
              <Text style={styles.badgeText}>{priority}</Text>
            </View>
            <View style={[styles.badge, styles.statusBadge]}>
              <Text style={styles.statusText}>{status}</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
      
      {/* Right Side: Edit and Delete Buttons */}
      <View style={styles.actions}>
        <TouchableOpacity onPress={onEdit} style={styles.actionBtn}>
          <Text style={styles.editBtnText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onDelete}>
          <Text style={styles.deleteBtnText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  item: { backgroundColor: '#FFF', padding: 15, borderRadius: 16, flexDirection: 'row', alignItems: 'center', marginHorizontal: 20, marginBottom: 12, elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
  leftContainer: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  circle: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: '#007AFF', marginRight: 15 },
  circleChecked: { backgroundColor: '#007AFF' },
  content: { flex: 1 },
  itemText: { fontSize: 16, fontWeight: '700', color: '#2D3436' },
  completedText: { textDecorationLine: 'line-through', color: '#ADB5BD' },
  assigneeText: { fontSize: 13, color: '#636E72', marginTop: 2 },
  badgeRow: { flexDirection: 'row', marginTop: 8 },
  badge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6, marginRight: 8 },
  badgeText: { color: '#FFF', fontSize: 10, fontWeight: '800' },
  statusBadge: { backgroundColor: '#E1E5EA' },
  statusText: { color: '#2D3436', fontSize: 10, fontWeight: '700' },
  actions: { alignItems: 'flex-end', justifyContent: 'center' },
  actionBtn: { marginBottom: 12 },
  editBtnText: { color: '#007AFF', fontWeight: 'bold', fontSize: 13 },
  deleteBtnText: { color: '#FF5252', fontWeight: 'bold', fontSize: 13 },
});