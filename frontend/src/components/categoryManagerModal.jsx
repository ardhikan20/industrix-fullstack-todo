import React, { useState, useEffect } from "react";
import {
  Modal,
  Table,
  Button,
  Space,
  Form,
  Input,
  notification,
  message,
  Popconfirm,
  Tag,
  Card,
} from "antd";
import { getCategories, createCategory, updateCategory, deleteCategory } from "../api/todoApi";

export default function CategoryManagerModal({ visible, onCancel, refreshTodoList }) {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const [editingCategory, setEditingCategory] = useState(null);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const data = await getCategories();
      console.log('Categories data received:', data); 
      
      let categoriesArray = [];
      if (Array.isArray(data)) {
        categoriesArray = data;
      } else if (data && Array.isArray(data.data)) {
        categoriesArray = data.data;
      }
      
      setCategories(categoriesArray.map((item) => ({ ...item, key: item.id })));
    } catch (error) {
      console.error('Error fetching categories:', error);
      notification.error({ message: "Gagal memuat kategori!" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (visible) {
      fetchCategories();
      form.resetFields();
      setEditingCategory(null);
    }
  }, [visible]);

  const handleFormSubmit = async (values) => {
    try {
      if (editingCategory) {
        await updateCategory(editingCategory.id, values);
        message.success(`Kategori "${values.name}" berhasil diperbarui.`);
      } else {
        await createCategory(values);
        message.success(`Kategori "${values.name}" berhasil dibuat.`);
      }

      form.resetFields();
      setEditingCategory(null);
      fetchCategories();
      refreshTodoList();
    } catch (error) {
      const msg = error.response?.data?.message || "Terjadi kesalahan saat menyimpan kategori.";
      message.error(msg);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteCategory(id);
      message.success("Kategori berhasil dihapus.");
      fetchCategories();
      refreshTodoList();
    } catch {
      message.error("Gagal menghapus kategori! Mungkin masih digunakan oleh Todo.");
    }
  };

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      render: (text, record) => <Tag color={record.color}>{text}</Tag>,
    },
    {
      title: "Color Code",
      dataIndex: "color",
    },
    {
      title: "Actions",
      render: (_, record) => (
        <Space size="middle">
          <Button
            type="link"
            onClick={() => {
              setEditingCategory(record);
              form.setFieldsValue(record);
            }}
          >
            Edit
          </Button>

          <Popconfirm
            title="Yakin ingin menghapus kategori ini?"
            onConfirm={() => handleDelete(record.id)}
            okText="Yes"
            cancelText="No"
          >
            <Button type="link" danger>
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Modal title="Manage Todo Categories" open={visible} onCancel={onCancel} footer={null} width={720}>
      <Card style={{ marginBottom: 16, borderRadius: 12 }}>
        <h3 style={{ marginBottom: 12, fontWeight: 600 }}>
          {editingCategory ? "Edit Kategori" : "Buat Kategori Baru"}
        </h3>

        <Form form={form} layout="inline" onFinish={handleFormSubmit} style={{ gap: 12 }}>
          <Form.Item name="name" rules={[{ required: true }]}>
            <Input placeholder="Category Name" style={{ width: 180 }} />
          </Form.Item>

          <Form.Item name="color" rules={[{ required: true }]}>
            <Input placeholder="Color Code (e.g. #FF0000)" style={{ width: 180 }} />
          </Form.Item>

          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit">
                {editingCategory ? "Update" : "Create"}
              </Button>

              {editingCategory && (
                <Button
                  onClick={() => {
                    form.resetFields();
                    setEditingCategory(null);
                  }}
                >
                  Cancel Edit
                </Button>
              )}
            </Space>
          </Form.Item>
        </Form>
      </Card>

      <Card style={{ borderRadius: 12 }}>
        <Table
          columns={columns}
          dataSource={categories}
          loading={loading}
          pagination={false}
          scroll={{ y: 320 }}
        />
      </Card>
    </Modal>
  );
}