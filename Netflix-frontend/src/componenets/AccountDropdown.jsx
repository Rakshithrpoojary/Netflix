import { TiPencil } from "react-icons/ti";
import { CgProfile } from "react-icons/cg";
import { FaRegUser } from "react-icons/fa";
import { IoIosHelpCircleOutline } from "react-icons/io";
import { Authcontext } from "../contexts/Authcontext";

function AccountDropdown({ setUtility }) {
  const { logoutUser } = Authcontext();
  return (
    <div
      onClick={() => setUtility((prev) => ({ ...prev, dropdown: false }))}
      className="fixed inset-0  z-50 duration-300  mt-15"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="absolute  right-10 top-0 text-white flex flex-col gap-4 bg-black p-5 rounded shadow-lg"
      >
        <div className="flex gap-2 justify-center items-center">
          <div className="flex flex-col gap-4">
            <TiPencil />
            <CgProfile />
            <FaRegUser />
            <IoIosHelpCircleOutline />
          </div>
          <div className="flex flex-col gap-2 -translate-x-1/2">
            <p>Manage Profiles</p>
            <p>Transfer Profile</p>
            <p>Account</p>
            <p>Help Center</p>
          </div>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            logoutUser();
          }}
        >
          Sign out
        </button>
      </div>
    </div>
  );
}

export default AccountDropdown;
