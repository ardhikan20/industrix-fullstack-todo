// src/components/TodoForm.jsx
import React, { useState, useEffect } from 'react';
import { Modal, Form, Input, Space, Select, Button, DatePicker, message, notification } from 'antd';
import { createTodo, updateTodo, getCategories } from '../api/todoApi';
import dayjs from 'dayjs';

const { Option } = Select;

const TodoForm = ({ visible, onCancel, currentTodo, onSuccess }) => {
    const [form] = Form.useForm();
    const [categories, setCategories] = useState([]);
    const isEditMode = !!currentTodo;

    useEffect(() => {
        if (!visible) return;

        const fetchCategories = async () => {
            try {
                const data = await getCategories();
                console.log('Categories received:', data); 
                
                if (Array.isArray(data)) {
                    setCategories(data);
                } else if (data && Array.isArray(data.data)) {

                    setCategories(data.data);
                } else {
                    console.warn('Unexpected categories format:', data);
                    setCategories([]);
                }
            } catch (error) {
                console.error('Error fetching categories:', error);
                notification.error({ message: 'Gagal memuat kategori!' });
                setCategories([]);
            }
        };

        fetchCategories();
    }, [visible]);

    useEffect(() => {
        if (currentTodo) {
            form.setFieldsValue({
                ...currentTodo,
                due_date: currentTodo.due_date ? dayjs(currentTodo.due_date) : null,
                category_id: currentTodo.category_id || null,
                priority: currentTodo.priority || 'medium',
            });
        } else {
            form.resetFields();
        }
    }, [currentTodo, form]);

    const onFinish = async (values) => {
        try {
            const dataToSend = {
                ...values,
                due_date: values.due_date ? values.due_date.toISOString() : null
            };

            if (isEditMode) {
                await updateTodo(currentTodo.id, dataToSend);
                message.success('Todo berhasil diperbarui!');
            } else {
                await createTodo(dataToSend);
                message.success('Todo baru berhasil dibuat!');
            }

            onSuccess();
            onCancel();
        } catch (error) {
            console.error(error);
            const msg = error.response?.data?.message || 'Terjadi kesalahan saat menyimpan.';
            message.error(msg);
        }
    };

    return (
        <Modal
            title={isEditMode ? "Edit Todo" : "Create New Todo"}
            open={visible}
            onCancel={onCancel}
            footer={null}
        >
            <Form
                form={form}
                layout="vertical"
                onFinish={onFinish}
            >
                {/* Title */}
                <Form.Item
                    name="title"
                    label="Title"
                    rules={[{ required: true, message: 'Please input the title!' }]}
                >
                    <Input />
                </Form.Item>

                {/* Description */}
                <Form.Item name="description" label="Description">
                    <Input.TextArea rows={3} />
                </Form.Item>

                {/* Category */}
                <Form.Item name="category_id" label="Category">
                    <Select placeholder="Select a category" allowClear>
                        {categories.map(cat => (
                            <Option key={cat.id} value={cat.id}>
                                {cat.name}
                            </Option>
                        ))}
                    </Select>
                </Form.Item>

                {/* Priority */}
                <Form.Item name="priority" label="Priority" initialValue="medium">
                    <Select placeholder="Select priority">
                        <Option value="high">High</Option>
                        <Option value="medium">Medium</Option>
                        <Option value="low">Low</Option>
                    </Select>
                </Form.Item>

                {/* Due Date */}
                <Form.Item name="due_date" label="Due Date">
                    <DatePicker style={{ width: '100%' }} />
                </Form.Item>

                {/* Submit & Cancel */}
                <Form.Item>
                    <Space style={{ marginTop: 20 }}>
                        <Button type="primary" htmlType="submit">
                            {isEditMode ? "Update Todo" : "Create Todo"}
                        </Button>
                        <Button onClick={onCancel}>Cancel</Button>
                    </Space>
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default TodoForm;