import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AddTaskModal } from '@/components/modals/add-task-modal';
import { DeleteConfirmModal } from '@/components/modals/delete-confirm-modal';
import { Priority, Status, Task, TaskItem } from '@/components/task-item';

const STORAGE_KEY = '@task_manager_storage';

// Main Component
export default function CrateTask() {
    const [taskList, setTaskList] = useState<Task[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // Input/Editing States
    const [taskText, setTaskText] = useState('');
    const [assignedTo, setAssignedTo] = useState('');
    const [priority, setPriority] = useState<Priority>('Medium');
    const [status, setStatus] = useState<Status>('Todo');
    const [editingId, setEditingId] = useState<string | null>(null);

    // UI States
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [isDeleteVisible, setIsDeleteVisible] = useState(false);
    const [targetId, setTargetId] = useState<string | null>(null);

    // Load tasks on mount and save on changes
    useEffect(() => {
        loadTasks();
    }, []);

    useEffect(() => {
        if (!isLoading) saveTasks();
    }, [taskList, isLoading]);
    // Load Tasks
    const loadTasks = async () => {
        try {
            const saved = await AsyncStorage.getItem(STORAGE_KEY);
            if (saved) setTaskList(JSON.parse(saved));
        } catch (e) { console.error(e); } finally { setIsLoading(false); }
    };
    // Save Tasks
    const saveTasks = async () => {
        try { await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(taskList)); }
        catch (e) { console.error(e); }
    };
    // Save or Update Task
    const handleSave = () => {
        if (!taskText.trim()) return;

        if (editingId) {
            setTaskList(taskList.map(t => t.id === editingId ? { ...t, text: taskText, assignedTo, priority, status } : t));
        } else {
            const newTask: Task = { id: Date.now().toString(), text: taskText, assignedTo: assignedTo || 'Me', completed: false, priority, status };
            setTaskList([...taskList, newTask]);
        }
        closeModal();
    };

    // Edit Task
    const openEdit = (task: Task) => {
        setEditingId(task.id);
        setTaskText(task.text);
        setAssignedTo(task.assignedTo);
        setPriority(task.priority);
        setStatus(task.status);
        setIsModalVisible(true);
    };

    // Close Modal
    const closeModal = () => {
        setIsModalVisible(false);
        setEditingId(null);
        setTaskText(''); setAssignedTo(''); setPriority('Medium'); setStatus('Todo');
    };

    // Loading State
    if (isLoading) return <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
    </View>;

    return (
        <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
            <View style={styles.header}>
                <Text style={styles.title}>All Tasks</Text>
            </View>
            {/* Task List */}
            <FlatList
                data={taskList}
                contentContainerStyle={{ paddingBottom: 100 }}
                renderItem={({ item }) => (
                    <TaskItem
                        {...item}
                        onToggle={() => setTaskList(taskList.map(t => t.id === item.id ? { ...t, completed: !t.completed } : t))}
                        onEdit={() => openEdit(item)}
                        onDelete={() => { setTargetId(item.id); setIsDeleteVisible(true); }}
                    />
                )}
            />

            <TouchableOpacity style={styles.fab} onPress={() => setIsModalVisible(true)}>
                <Text style={styles.fabText}>+</Text>
            </TouchableOpacity>
            {/* Add/Edit Task Modal */}
            <AddTaskModal
                visible={isModalVisible} isEditing={!!editingId}
                taskText={taskText} assignedTo={assignedTo} priority={priority} status={status}
                onTextChange={setTaskText} onAssigneeChange={setAssignedTo} setPriority={setPriority} setStatus={setStatus}
                onClose={closeModal} onSave={handleSave}
            />
            {/* Delete Confirmation Modal */}
            <DeleteConfirmModal visible={isDeleteVisible} onClose={() => setIsDeleteVisible(false)} onConfirm={() => {
                setTaskList(taskList.filter(t => t.id !== targetId));
                setIsDeleteVisible(false);
            }} />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F8F9FA' },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    header: { paddingTop: 20, paddingHorizontal: 25, marginBottom: 20 },
    title: { fontSize: 32, fontWeight: '900' },
    count: { color: '#007AFF', fontWeight: '700' },
    fab: { position: 'absolute', bottom: 40, right: 30, width: 65, height: 65, backgroundColor: '#007AFF', borderRadius: 33, justifyContent: 'center', alignItems: 'center', elevation: 8 },
    fabText: { color: 'white', fontSize: 35, fontWeight: '300' }
});