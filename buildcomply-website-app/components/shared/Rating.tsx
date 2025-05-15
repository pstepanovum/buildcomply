import { faStar } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

interface RatingStarsProps {
  rating: number;
  ratingColor: string;
  ratingEmptyColor: string;
}

export const RatingStars: React.FC<RatingStarsProps> = ({ rating, ratingColor, ratingEmptyColor }) => {
  const stars = []
  for (let i = 0; i < 5; i++) {
    if (i < rating) {
      stars.push(<FontAwesomeIcon icon={faStar} key={i} className={ratingColor} />)
    } else {
      stars.push(<FontAwesomeIcon icon={faStar} key={i} className={ratingEmptyColor} />)
    }
  }
  return <div>{stars}</div>
}