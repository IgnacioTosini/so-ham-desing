'use client';

import { FaArrowRightLong } from 'react-icons/fa6';
import { ProductNavigationImage, ProductNavigationLink } from '@/components/ui/productNavigation/ProductNavigationLink';
import { Product } from '@/types';
import './_completedItem.scss';

interface Props {
  item: Product;
}

export const CompletedItem = ({ item }: Props) => {
  return (
    <div className='viewPiecesItem' key={item.id}>
      <ProductNavigationLink
        product={item}
        className="viewPiecesItemPictureLink"
        ariaLabel={`Ver detalles de ${item.name}`}
      >
        <ProductNavigationImage product={item} className="viewPiecesItemPicture" alt={`Pieza ${item.name}`} />
      </ProductNavigationLink>
      <div className='viewPiecesItemContent'>
        <div className='viewPiecesItemInfo'>
          <div>
            <h3>{item.name}</h3>
            <p className='viewPiecesItemDescription'>{item.description}</p>
          </div>
          <p className='viewPiecesItemPrice'>${item.price.toLocaleString("es-AR")}</p>
        </div>
        <ProductNavigationLink
          product={item}
          className='viewPiecesItemButton'
        >
          Ver detalle
          <FaArrowRightLong className='viewPiecesItemButtonIcon' />
        </ProductNavigationLink>
      </div>
    </div>
  )
}
