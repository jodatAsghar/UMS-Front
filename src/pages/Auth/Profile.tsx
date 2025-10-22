import  { PureComponent } from 'react';
import { Link } from "react-router-dom";
import { FaPlus } from "react-icons/fa";
import AdminSidebar from "../../components/Layout/AdminSidebar";
export default class Profile extends PureComponent {
  render() {
    return (
      <div className="admin-container">
      {/* <AdminSidebar /> */}
     
      <Link to="/admin/product/new" className="create-product-btn">
        <FaPlus />
      </Link>
      <main>ddddd</main>
    </div>
    )
  }
}
