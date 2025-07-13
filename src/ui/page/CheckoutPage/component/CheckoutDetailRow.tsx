import type {TransactionProductDto} from "../../../../data/transaction.type.ts";


type Props = {
  transactionProductDto: TransactionProductDto
}

export default function CheckoutDetailRow({transactionProductDto}: Props) {
  return (
    <tr>
      <td>
        {transactionProductDto.product.name}
      </td>
      <td>
        <img
          src={transactionProductDto.product.imageUrl}
          alt={transactionProductDto.product.name}
          style={{width: "100px", height: "100px"}}
        />
      </td>
      <td>
        ${transactionProductDto.product.price.toFixed(2)}
      </td>
      <td
        style={{textAlign: "center"}}
      >
        {transactionProductDto.quantity}
      </td>
      <td
        style={{textAlign: "right"}}
      >
        ${transactionProductDto.subtotal.toFixed(2)}
      </td>
    </tr>
  )
}