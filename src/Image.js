import React, { Component } from 'react';
import product from './product';

// Image Component
function Image() {
  return (
    <img src={product.image} alt={product.name} width="200"/>
  )
}

export default Image;