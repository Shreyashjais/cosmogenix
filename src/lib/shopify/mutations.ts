export const CREATE_CART_MUTATION = `
mutation cartCreate($lines: [CartLineInput!]!) {
  cartCreate(
    input: {
      lines: $lines
    }
  ) {
    cart {
      id
      checkoutUrl
    }

    userErrors {
      field
      message
    }
  }
}
`;