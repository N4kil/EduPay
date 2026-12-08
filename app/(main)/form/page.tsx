export default function Form()
{
    return(
        <div className="container">
            <h1>Form sign in</h1>
            <form action="" className="flex flex-col">
                <input className="p-2" type="email"/>
                <input className='p-2' type="password" />
                <button className="bg-blue-600 p-2">Sing in</button>
            </form>
        </div>
    )
}
