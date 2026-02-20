import React, {useRef, useState, useEffect } from 'react';
import axios from './axios';
import './App.css'
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";

const LOGIN_URL = '/user/login';

const Login = () => {


    const [user, setUser] = useState('');
    const [pwd, setPwd] = useState('');
    const [errMsg, setErrMsg] = useState('');
    const [success, setSuccess] = useState(false);



    useEffect(() => {
        setErrMsg('');
    }, [user, pwd])

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            console.log(user, pwd);
            const response = await axios.post(LOGIN_URL,
                JSON.stringify({ user, pwd }),
                {
                    headers: { 'Content-Type': 'application/json' },
                    withCredentials: true
                }
            );
            console.log(JSON.stringify(response?.data));
            //console.log(JSON.stringify(response));
            const accessToken = response?.data?.accessToken;
            const roles = response?.data?.roles;
            setAuth({ user, pwd, roles, accessToken });
            setUser('');
            setPwd('');
            setSuccess(true);
        } catch (err) {
            if (!err?.response) {
                setErrMsg('No Server Response');
            } else if (err.response?.status === 400) {
                setErrMsg('Missing Username or Password');
            } else if (err.response?.status === 401) {
                setErrMsg('Unauthorized');
            } else {
                setErrMsg('Login Failed');
            }
        }
    }

/*
    const handleSubmit = (e) => {
      e.preventDefault();

      fetch("http://127.0.0.1:8000/api/user/login", {
        method: 'POST',
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: password
        })
      })
        .then((response) => response.json())
        .then(() => {
          setMessage("Sikeres bejelentkezés");
          setEmail("")
          setPassword("");
        })
        .catch(() => {
          setMessage("Hiba!")
        })
    }
      const handleSubmit = async () => {
        try {
            const response =
                await axios.post('/api/user/login',
                    { email, password });
            setMessage(response.data.message);
        } catch (error) {
            console.error('Error logging in:', error);
            setMessage('Hiba lépett fel a bejelntkezés során');
        }
    };*/

    return (
    <main className="main-bg min-vh-100 d-flex flex-column">

      <section className="flex-grow-1 d-flex align-items-start">
        <Container>
          <Row className="justify-content-center">
            <Col lg={10}>
              <Card className="login-card shadow-lg border-0">
                <Row className="g-0">

                  <Col md={6} className="left-side d-flex align-items-center justify-content-center">
                    <img src="logo.png" alt="Tűzoltóság logó" className="img-fluid logo-img" />
                  </Col>

                  <Col md={6} className="right-side d-flex align-items-center">
                    <Card.Body className="w-100 px-5">

                      <Form onSubmit={handleSubmit}>

                        <Form.Group className="mb-4">
                          <Form.Label>Email</Form.Label>
                          <Form.Control
                            type="email"
                            placeholder="pelda@gmail.com"
                            value={user}
                            onChange={(e) => setUser(e.target.value)}
                            className="custom-input"
                          />
                        </Form.Group>

                        <Form.Group className="mb-5">
                          <Form.Label>Jelszó</Form.Label>
                          <Form.Control
                            type="password"
                            placeholder="********"
                            value={pwd}
                            onChange={(e) => setPwd(e.target.value)}
                            className="custom-input"
                          />
                        </Form.Group>

                        <div className="text-center">
                          <Button 
                                type="submit" 
                                className="login-button">
                            Bejelentkezés
                          </Button>
                        </div>

                      </Form>

                    </Card.Body>
                  </Col>

                </Row>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

    </main>
  );
}

export default Login;