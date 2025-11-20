import { Layout, Row, Col } from "antd";
import TodoList from "./pages/todoList";

const { Header, Content } = Layout;

export default function App() {
  return (
    <Layout style={{ minHeight: "100vh", background: "#f5f5f5" }}>
      
      {/* HEADER */}
      <Header 
        style={{
          background: "#fff",
          padding: "0 24px",
          borderBottom: "1px solid #e5e5e5",
          display: "flex",
          alignItems: "center",
          fontSize: 18,
          fontWeight: 600,
        }}
      >
        Todo App
      </Header>

      <Content style={{ padding: "24px" }}>
        <Row justify="center">
          
          <Col xs={24} sm={24} md={24} lg={24} xl={24}>
            <div
              style={{
                background: "#fff",
                padding: "24px",
                minHeight: 380,
                borderRadius: "8px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                width: "100%",
                overflowX: "auto",
              }}
            >
              <TodoList />
            </div>
          </Col>

        </Row>
      </Content>
    </Layout>
  );
}
