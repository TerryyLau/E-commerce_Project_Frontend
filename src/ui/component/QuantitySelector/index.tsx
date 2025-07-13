import {Button, Stack} from "react-bootstrap";

type Props = {
  quantity: number;
  quantityMinusOne: () => void;
  quantityPlusOne: () => void;
}

export default function QuantitySelector({quantity, quantityMinusOne, quantityPlusOne}: Props) {

  return (
    <Stack direction="horizontal">
      <Button
        variant="outline-secondary"
        className="rounded-0 d-flex justify-content-center align-items-center"
        style={{color: "#3643BA", width: "48px", height: "48px"}}
        onClick={quantityMinusOne}
      >
        <span style={{fontSize: "24px"}}>
          -
        </span>
      </Button>
      <div
        className="d-flex justify-content-center align-items-center border border-secondary"
        style={{width: "60px", height: "48px"}}>
        {quantity}
      </div>
      <Button
        variant="outline-secondary"
        className="rounded-0 d-flex justify-content-center align-items-center"
        style={{color: "#3643BA", width: "48px", height: "48px"}}
        onClick={quantityPlusOne}
      >
        <span style={{fontSize: "24px"}}>
          +
        </span>
      </Button>
    </Stack>
  );
}