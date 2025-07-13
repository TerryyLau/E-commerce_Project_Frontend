import {FloatingLabel, Form} from "react-bootstrap";

type Props = {
  productFilter: string;
  handleProductFilterChange: (product: string) =>  void;
}

export default function FilterForm({productFilter, handleProductFilterChange}: Props) {
  return (
    <>
      <FloatingLabel
        controlId="floatingInput"
        label="Search Product"
        className="mt-3 mb-3 shadow-sm"
        style={{width: "30vw"}}
      >
        <Form.Control
          type="text"
          value={productFilter}
          placeholder="Search Product"
          onChange={(event) => {
            handleProductFilterChange(event.target.value);
          }}
        />
      </FloatingLabel>

    </>
  )
}
