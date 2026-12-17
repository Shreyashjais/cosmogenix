export const GET_PRODUCTS_QUERY = `
query GetProducts {
  products(first: 100) {
    edges {
      node {
        id
        title
        handle
        description

        featuredImage {
          url
        }

        priceRange {
          minVariantPrice {
            amount
            currencyCode
          }
        }

        variants(first: 1) {
          edges {
            node {
              id
              availableForSale
            }
          }
        }
      }
    }
  }
}
`;

export const GET_PRODUCT_BY_HANDLE_QUERY = `
query GetProductByHandle($handle: String!) {
  product(handle: $handle) {
    id
    title
    handle
    description

    featuredImage {
      url
    }

    images(first: 20) {
      edges {
        node {
          url
        }
      }
    }

    priceRange {
      minVariantPrice {
        amount
        currencyCode
      }
    }

    variants(first: 1) {
      edges {
        node {
          id
          availableForSale
        }
      }
    }
  }
}
`;

export const GET_VARIANTS_AVAILABILITY_QUERY = `
query GetVariantsAvailability($ids: [ID!]!) {
  nodes(ids: $ids) {
    ... on ProductVariant {
      id
      availableForSale
    }
  }
}
`;