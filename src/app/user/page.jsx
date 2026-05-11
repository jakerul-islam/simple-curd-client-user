import AddUserModal from "../components/AddUserModal";
import UserTable from "../components/UserTable";
import { deleteUser, insertUser } from "../lib/actions";
import { getUsers } from "../lib/data";



const UserPage =async () => {

    const users = await getUsers()    
    return (
        <div >
            <div className="flex justify-center my-7">
                <h2>{users.length}</h2>
            <AddUserModal createUserAction={insertUser}></AddUserModal>
            </div>
            <UserTable users={users} deleteUserAction ={deleteUser}></UserTable>
        </div>
    );
};

export default UserPage;