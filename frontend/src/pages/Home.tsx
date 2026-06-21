import Header from "../components/Header";

const Home = () => {
  return (
    <>
        <Header/>
        <div className="max-w-4xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
            <h1 className="text-4xl font-bold mb-4 text-gray-900">Welcome to the Home Page</h1>
        </div>
    </>
  )
}

export default Home;