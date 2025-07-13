import {Button, Card, Container, Table} from "react-bootstrap";
import type {TransactionDto} from "../../../../data/transaction.type.ts";
import CheckoutDetailRow from "./CheckoutDetailRow.tsx";

type Props = {
  transactionData: TransactionDto
  handlePayTransaction: () => void
}

export default function CheckoutDetailContainer({transactionData, handlePayTransaction}: Props) {
  return (
    <Container
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: '85vh', backgroundColor: "#F2F2F2" }}
    >
      <Card className="shadow-none" style={{width: "80vw"}}>
        <Card.Body>
          <Card.Title
            style={{fontFamily: "Roboto", fontWeight: "bolder", fontSize: "18px"}}
          >
            Order Summary
          </Card.Title>
          <br/>

          <div className="table-responsive">
            <Table className="table align-middle mb-0">
              <thead style={{backgroundColor: "white"}}>
              <tr>
                <th style={{fontFamily: "Roboto", fontWeight: "bolder", fontSize: "16px"}}>Product</th>
                <th style={{fontFamily: "Roboto", fontWeight: "bolder", fontSize: "16px"}}>Image</th>
                <th style={{fontFamily: "Roboto", fontWeight: "bolder", fontSize: "16px"}}>Price</th>
                <th style={{fontFamily: "Roboto", fontWeight: "bolder", fontSize: "16px", textAlign: "center"}}>Quantity</th>
                <th style={{fontFamily: "Roboto", fontWeight: "bolder", fontSize: "16px", textAlign: "right"}}>Subtotal</th>
              </tr>
              </thead>
              <tbody>
              {transactionData.items.map((transactionProductDto) => (
                <CheckoutDetailRow
                  key={transactionProductDto.tpid}
                  transactionProductDto={transactionProductDto}
                />
              ))
              }
              </tbody>
              <tfoot>
                <tr>
                  <td
                    colSpan={4}
                    style={{textAlign: "right"}}
                  >
                    Total:
                  </td>
                  <td
                    colSpan={0}
                    style={{textAlign: "right"}}
                  >
                    HK${transactionData.total.toFixed(2)}
                  </td>
                </tr>
                <tr>
                  <td
                    colSpan={4}
                    style={{textAlign: "right"}}
                  >
                  </td>
                  <td
                    colSpan={0}
                    style={{textAlign: "right"}}
                  >
                    <Button
                      onClick={handlePayTransaction}
                      className="rounded-0"
                      style={{ backgroundColor: "#2E3898", color: "white", borderColor: "transparent"}}
                    >
                      Place Order
                    </Button>
                  </td>
                </tr>
              </tfoot>
            </Table>
          </div>

        </Card.Body>
      </Card>
    </Container>
  );
}