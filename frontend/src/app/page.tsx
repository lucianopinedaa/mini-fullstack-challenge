'use client';

import { useEffect, useState } from 'react';
import {
  Form,
  Input,
  InputNumber,
  DatePicker,
  Button,
  Table,
  message,
  Card,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import dayjs, { Dayjs } from 'dayjs';
import type { ProductionOrder } from '../types/productionOrder';

interface FormValues {
  reference: string;
  product: string;
  quantity: number;
  dueDate: Dayjs;
}

const API_BASE_URL = 'http://localhost:3001/api/production-orders';

export default function HomePage() {
  const [form] = Form.useForm<FormValues>();
  const [orders, setOrders] = useState<ProductionOrder[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_BASE_URL);
      if (!res.ok) throw new Error('Error fetching orders');
      const data: ProductionOrder[] = await res.json();
      setOrders(data);
    } catch (error) {
      console.error(error);
      message.error('Error al cargar órdenes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleAddOrder = async (values: FormValues) => {
    try {
      setSubmitting(true);

      const body = {
        reference: values.reference,
        product: values.product,
        quantity: values.quantity,
        dueDate: values.dueDate.toISOString(),
      };

      const res = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || 'Error al crear la orden');
      }

      message.success('Orden creada correctamente');
      form.resetFields();
      await fetchOrders();
    } catch (error) {
      console.error(error);
      message.error('Error al crear la orden');
    } finally {
      setSubmitting(false);
    }
  };

  const columns: ColumnsType<ProductionOrder> = [
    { title: 'Reference', dataIndex: 'reference', key: 'reference' },
    { title: 'Product', dataIndex: 'product', key: 'product' },
    { title: 'Quantity', dataIndex: 'quantity', key: 'quantity' },
    {
      title: 'Due Date',
      dataIndex: 'dueDate',
      key: 'dueDate',
      render: (value: string) => dayjs(value).format('YYYY-MM-DD'),
    },
    { title: 'Status', dataIndex: 'status', key: 'status' },
    {
      title: 'Created At',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (value: string) => dayjs(value).format('YYYY-MM-DD HH:mm'),
    },
  ];

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#e9f5ff', // celeste muy claro
        padding: '40px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <h1 style={{ color: '#1a4a73', marginBottom: '20px', fontWeight: 700 }}>
        Production Orders
      </h1>

      <Card
        style={{
          width: '100%',
          maxWidth: '900px',
          marginBottom: '24px',
          borderRadius: '12px',
          boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.08)',
        }}
      >
        <Form<FormValues>
          form={form}
          layout="vertical"
          onFinish={handleAddOrder}
        >
          <Form.Item
            label="Reference"
            name="reference"
            rules={[{ required: true, message: 'Reference requerida' }]}
          >
            <Input placeholder="Ej: REF-001" />
          </Form.Item>

          <Form.Item
            label="Product"
            name="product"
            rules={[{ required: true, message: 'Product requerido' }]}
          >
            <Input placeholder="Nombre del producto" />
          </Form.Item>

          <Form.Item
            label="Quantity"
            name="quantity"
            rules={[{ required: true, message: 'Quantity requerida' }]}
          >
            <InputNumber
              min={1}
              style={{ width: '100%' }}
              placeholder="Cantidad"
            />
          </Form.Item>

          <Form.Item
            label="Due Date"
            name="dueDate"
            rules={[{ required: true, message: 'Due date requerida' }]}
          >
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={submitting}
              style={{
                backgroundColor: '#4da3ff',
                borderColor: '#4da3ff',
                width: '100%',
                height: '40px',
                borderRadius: '8px',
                fontWeight: 'bold',
              }}
            >
              Add Order
            </Button>
          </Form.Item>
        </Form>
      </Card>

      <Card
        style={{
          width: '100%',
          maxWidth: '900px',
          borderRadius: '12px',
          boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.08)',
        }}
      >
        <Table
          rowKey="id"
          columns={columns}
          dataSource={orders}
          loading={loading}
          pagination={{ pageSize: 5 }}
        />
      </Card>
    </div>
  );
}
