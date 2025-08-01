import {Alert, Button, Card, Col, Form, Row} from "react-bootstrap";
import {type FormEvent, useState} from "react";
import {useRouter} from "@tanstack/react-router";
import * as FirebaseAuthService from "../../../../authService/FirebaseAuthService.ts";

export default function LoginContainer() {
  const [isLoginFailed, setLoginFailed] = useState(false);

  const router = useRouter()

  const handleSigninWithEmailAndPassword = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const target = event.target as typeof event.target & {
      email: { value: string };
      password: { value: string };
    };
    const email = target.email.value;
    const password = target.password.value;

    const loginResult = await FirebaseAuthService.signInWithEmailAndPassword(email, password);

    if (loginResult) {
      router.history.back();
    } else {
      setLoginFailed(true);
    }
  }

  const handleGoogleSignin = async () => {
    const loginResult =  await FirebaseAuthService.signInWithGoogle()

    if (!loginResult) {
      setLoginFailed(true);
    } else {
      router.history.back();
    }
  }


  return (
    <>
      {/*<div className="d-flex justify-content-center align-content-center" style={{height: "40px"}}>*/}
      {/*  <Link to="/">*/}
      {/*    <Navbar.Brand href="#home">*/}
      {/*      <div className="me-3" style={{height: "40px"}}>*/}
      {/*        <img*/}
      {/*          src={image}*/}
      {/*          alt="Decathlon Logo"*/}
      {/*          style={{ maxHeight: '8rem' }}*/}
      {/*        />*/}
      {/*      </div>*/}
      {/*    </Navbar.Brand>*/}
      {/*  </Link>*/}
      {/*</div>*/}

      {/*<br/>*/}

      <Card className="m-5 border border-white rounded-0" style={{ maxWidth: '100%' }}>
        <Row className="g-3 align-items-center">
          <Col md={6}>
            <Card.Img src="https://login.decathlon.net/assets/side_picture-q3YSYl53.webp" />
          </Col>
          <Col md={6}>
            <Card.Body>
              <Card.Title className="mb-3">
                <h5 style={{fontFamily: 'Roboto', fontWeight: 'bold'}}>
                  I already have an account
                </h5><br/>
                <p style={{fontFamily: 'Roboto', fontSize: "16px"}}
                >
                  If you have an account, sign in with your email address.
                </p>
              </Card.Title>

              <Form className="mt-4" style={{fontFamily: "Roboto"}} onSubmit={handleSigninWithEmailAndPassword}>
                {
                  isLoginFailed &&
                    <Alert variant="danger">
                        Login Fail!!!
                    </Alert>

                }

                <Form.Group className="mb-4">
                  <Form.Label>Email*</Form.Label>
                  <Form.Control type="email" name="email"/>
                </Form.Group>
                <Form.Group className="mb-4">
                  <Form.Label>Password*</Form.Label>
                  <Form.Control type="password" name="password"/>
                </Form.Group>
                <div className="d-grid gap-2, mt-3">
                  <Button
                    variant="outline-light"
                    type="submit"
                    className="rounded-0 p-4"
                    style={{backgroundColor: "#2E3898", fontFamily: "Roboto", border: "none"}}>
                    Sign In
                  </Button>
                </div>
              </Form>

              <hr/>

              <div className="d-grid gap-2, mt-3">
                <Button
                  onClick={handleGoogleSignin}
                  variant="outline-light"
                  className="rounded-0 p-4 text-black d-flex justify-content-center align-items-center"
                  style={{backgroundColor: "white", fontFamily: "Roboto", border: "2px", borderColor: "lightgrey", borderStyle: "solid"}}>
                  <div className="me-auto">
                    <img
                      style={{width: "24px", height: "24px"}}
                      src="https://www.gstatic.com/marketing-cms/assets/images/d5/dc/cfe9ce8b4425b410b49b7f2dd3f3/g.webp=s48-fcrop64=1,00000000ffffffff-rw"
                    />
                  </div>
                  <div className="me-auto">
                    Sign in with Google
                  </div>
                </Button>
              </div>
            </Card.Body>
          </Col>
        </Row>
      </Card>
    </>
  )
}