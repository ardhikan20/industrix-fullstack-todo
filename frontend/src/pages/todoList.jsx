import React, { useState, useEffect } from 'react';
import {
  Table, Button, Space, Input, Pagination, Tag, notification, message, Row, Col
} from 'antd';

import { 
  getTodos, getCategories, toggleTodoCompletion, deleteTodo 
} from '../api/todoApi';

import TodoForm from '../components/todoForm';
import CategoryManagerModal from '../components/categoryManagerModal';

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const [isCategoryModalVisible, setIsCategoryModalVisible] = useState(false);

  // ===== FETCH DATA =====
const fetchData = async () => {
  setLoading(true);
  try {
    const todoRes = await getTodos({
      page: pagination.current,
      limit: pagination.pageSize,
      search: searchTerm
    });

    const todosArray = Array.isArray(todoRes.data) ? todoRes.data : [];
    const todosWithKey = todosArray.map(item => ({ ...item, key: item.id }));
    setTodos(todosWithKey);

    setPagination(prev => ({
      ...prev,
      total: todoRes.pagination?.total || todosWithKey.length
    }));

    await getCategories(); 
  } catch (err) {
    console.error(err);
    notification.error({
      message: 'Gagal memuat data',
      description: 'Pastikan backend berjalan dan response benar'
    });
    setTodos([]);
  } finally {
    setLoading(false);
  }
};


  useEffect(() => {
    fetchData();
  }, [pagination.current, pagination.pageSize, searchTerm]);

  // ===== HANDLER =====
  const handlePageChange = (page, pageSize) => {
    setPagination(prev => ({ ...prev, current: page, pageSize }));
  };

  const handleSearch = (value) => {
    setPagination(prev => ({ ...prev, current: 1 })); 
    setSearchTerm(value);
  };

  const handleToggleComplete = async (id) => {
    try {
      await toggleTodoCompletion(id);
      message.success('Status berhasil diubah!');
      fetchData();
    } catch {
      message.error('Gagal mengubah status!');
    }
  };

  const handleCreate = () => {
    setEditingTodo(null);
    setIsModalVisible(true);
  };

  const handleEdit = (todo) => {
    setEditingTodo(todo);
    setIsModalVisible(true);
  };

  const handleDelete = async (id) => {
    try {
      await deleteTodo(id);
      message.success('Todo berhasil dihapus!');
      fetchData();
    } catch {
      message.error('Gagal menghapus Todo!');
    }
  };

  // ===== TABLE COLUMNS =====
  const columns = [
    {
      title: 'Title',
      dataIndex: 'title',
      ellipsis: true,
    },
    {
      title: 'Category',
      dataIndex: 'category',
      responsive: ['md'],
      render: (Cat) => (
        <Tag color={Cat?.color || 'default'}>
          {Cat?.name || 'Uncategorized'}
        </Tag>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'completed',
      render: (completed) => completed ? '✅ Done' : '⏳ Pending'
    },
    {
      title: 'Due Date',
      dataIndex: 'due_date',
      responsive: ['md'],
      render: (date) => date ? new Date(date).toLocaleDateString() : '-'
    },
    {
      title: 'Priority',
      dataIndex: 'priority',
      responsive: ['md'],
      render: (priority) => {
        let color = 'default';
        if (priority === 'high') color = 'red';
        else if (priority === 'medium') color = 'yellow';
        else if (priority === 'low') color = 'green';
        return <Tag color={color}>{priority?.toUpperCase()}</Tag>;
      }
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 160,
      responsive: ['md'],
      fixed: 'right',
      render: (_, record) => (
        <Space direction="vertical" size="small">
          <Button type="link" size="small" onClick={() => handleToggleComplete(record.id)}>
            {record.completed ? 'Mark Incomplete' : 'Mark Complete'}
          </Button>
          <Space size="small">
            <Button type="link" size="small" onClick={() => handleEdit(record)}>Edit</Button>
            <Button type="link" danger size="small" onClick={() => handleDelete(record.id)}>Delete</Button>
          </Space>
        </Space>
      ),
    }
  ];


  return (
    <div style={{ width: '100%' }}>
      {/* SEARCH + BUTTONS */}
      <Row gutter={[8, 8]} style={{ marginBottom: 16 }}>
        <Col xs={24} md={12}>
          <Space.Compact style={{ width: '100%' }}>
            <Input
              placeholder="Search by Title"
              allowClear
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              onPressEnter={e => handleSearch(e.target.value)}
            />
            <Button type="primary" onClick={() => handleSearch(searchTerm)}>Search</Button>
          </Space.Compact>
        </Col>

        <Col xs={24} md={12}>
          <Space wrap style={{ width: '100%', justifyContent: 'flex-end' }}>
            <Button onClick={() => setIsCategoryModalVisible(true)}>Manage Categories</Button>
            <Button type="primary" onClick={handleCreate}>Add New Todo</Button>
          </Space>
        </Col>
      </Row>

      <Table
        columns={columns}
        dataSource={todos}
        loading={loading}
        pagination={false} 
        rowKey="id"
        scroll={{ x: 'max-content' }}
        size="small"
      />

      <div style={{ marginTop: 16, display: 'flex', justifyContent: 'center' }}>
        <Pagination
          current={pagination.current}
          pageSize={pagination.pageSize}
          total={pagination.total}
          onChange={handlePageChange}
          showSizeChanger
          responsive
        />
      </div>

      <TodoForm
        visible={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        currentTodo={editingTodo}
        onSuccess={fetchData}
      />

      <CategoryManagerModal
        visible={isCategoryModalVisible}
        onCancel={() => setIsCategoryModalVisible(false)}
        refreshTodoList={fetchData}
      />
    </div>
  );
}

export default TodoList;
