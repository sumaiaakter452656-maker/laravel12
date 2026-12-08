import React from 'react'
import { Link } from '@inertiajs/react';
function Navber() {
  return (
    <>
        <Link href="/">Home</Link> |
        <Link href="/contact">Contact</Link>|
        <Link href="/about">About</Link>
        <hr />

    </>
  )
}

export default Navber
