import React from "react";
import Link from "next/link";

const UserDashboard = () => {
  return (
    <>
      <h1>userDashboard</h1>
      <ul>
        <li>
          <Link href="userdashboard/userprofile">
            personal info
          </Link>
        </li>
        <li>
          <Link href="userdashboard/myorders">
            my orders
          </Link>
        </li>
        <li>
          <Link href="userdashboard/myaddresses">
            my addrss
          </Link>
        </li>
        <li>
          <Link href="userdashboard/myredcash">
            my redcash
          </Link>
        </li>
        <li>
          <Link href="userdashboard/helpandsupport">
            help and support
          </Link>
        </li>
      </ul>
    </>
  );
};

export default UserDashboard;
