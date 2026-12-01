import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import { useState, type SyntheticEvent } from 'react'

interface GuestItemProps {
  id: number;
  name: string;
  email: string;
  phone: string;
  ticketType: "standard" | "vip" | "student" | "premium" | "speaker" | "";
}

interface FormDataProps {
  onSubmit: (data: GuestItemProps) => void
}
function GuestItem({ id, name, email, phone, ticketType }: GuestItemProps){


  function getinitials(name: string){
    const name_split = [
        name.split(" ")[0],
        name.split(" ")[1]
    ]
    // console.log(name_split[0].at(0), name_split[1].at(0))
    return (
        <div>
          {name_split.map(name => name.at(0))}
        </div>
    )

  }



  return(
   <article className="list-group-item px-0 py-3">

                  <div className="d-flex align-items-center gap-3" key={id}>

                    <div className="guest-avatar">
                      {getinitials(name)}
                    </div>

                    <div className="flex-grow-1">
                      <div className="fw-semibold">
                        {name}
                      </div>
                      <div className="small text-secondary">
                        {email}
                      </div>
                      <div className="small text-secondary">
                        {phone}
                      </div>
                    </div>

                    <div className="text-end">
                      <span className="badge bg-primary">
                        {ticketType}
                      </span>
                      <div className="mt-2">
                        <button
                          className="btn btn-sm btn-outline-danger"
                          type="button"
                        >
                          Usuń
                        </button>
                      </div>
                    </div>

                  </div>

                </article>   
  )
}


function FormData({onSubmit}: FormDataProps){
  const [guest, setGuestData] = useState<GuestItemProps>({
    id: 0,
    name: "",
    email: "",
    phone: "+48",
    ticketType: ""
  })

  function handleSubmit(event: SyntheticEvent){
    event.preventDefault();
    setGuestData({
      id: 0,
      name: "",
      email: "",
      phone: "+48",
      ticketType: ""
    })
    onSubmit(guest)
    console.log(initialGuests);
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>){
    const {name, value} = event.target;

    setGuestData(data => ({
      ...data,
      [name] : value
    }));
  }

  return(
<div className="col-lg-4">
            <section className="card shadow-sm p-4">
              <h2 className="h5 fw-bold mb-3">
                Dodaj uczestnika
              </h2>

              <form onSubmit={handleSubmit}>

                <div className="mb-3">
                  <label className="form-label">
                    Imię i nazwisko
                  </label>
                  <input
                      value={guest.name}
                      name="name"
                    type="text"
                    className="form-control is-invalid"
                    placeholder="Jan Kowalski"
                      onChange={handleChange}
                  />
                  <div className="invalid-feedback">
                    Podaj poprawne imię i nazwisko.
                  </div>


                  <label className="form-label">
                    Adres e-mail
                  </label>
                  <input
                      value={guest.email}
                      name="email"
                    type="text"
                    className="form-control is-invalid"
                    placeholder="smth@gmail.com"
                      onChange={handleChange}
                  />
                  <div className="invalid-feedback">
                    Podaj poprawny email.
                  </div>


                  <label className="form-label">
                    Numer Telefonu
                  </label>
                  <input
                      value={guest.phone}
                      name="phone"
                    type="text"
                    className="form-control is-invalid"
                    placeholder="+48 111111111"
                      onChange={handleChange}
                  />
                  <div className="invalid-feedback">
                    Podaj poprawne imię i nazwisko.
                  </div>
                  <label className="form-label">
                    Rodzaj biletu
                  </label>
                  <select name="ticketType" value={guest.ticketType} id="ticketType" onChange={handleChange}>
                    <option value="standard">Standard</option>
                    <option value="student">Student</option>
                    <option value="vip">VIP</option>
                    <option value="premium">Premium</option>
                    <option value="speaker">Speaker</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100"
                >
                  Dodaj uczestnika
                </button>

              </form>
            </section>
          </div>

  )
}



const initialGuests: GuestItemProps[]  = [
  {
    id: 1,
    name: "Anna Kowalska",
    email: "anna@example.com",
    phone: "+48501123456",
    ticketType: "standard",
  },
  {
    id: 2,
    name: "Jan Nowak",
    email: "jan@example.com",
    phone: "+48602123456",
    ticketType: "vip",
  },
  {
    id: 3,
    name: "Maria Wiśniewska",
    email: "maria@example.com",
    phone: "+48603123456",
    ticketType: "student",
  },
];

function App() {
  const [guests, setGuests] = useState<GuestItemProps[]>(initialGuests);

  function addGuest(guest: GuestItemProps) {
    setGuests(prev => [...prev, guest]);
  }
  return (
  <>
      {/* <!-- NAVBAR --> */}
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand fw-bold">
            Event Guest Manager
          </span>
          <span id="authorName" className="text-white-50">
            NAZWISKO IMIĘ
          </span>
        </div>
      </nav>

      <main className="container pb-5">
        {/* <!-- HEADER --> */}
        <div className="mb-4">
          <h1 className="h3 fw-bold">Zarządzanie uczestnikami</h1>
          <p className="text-secondary">
            Zarządzaj listą gości i rejestruj nowych uczestników wydarzenia.
          </p>
        </div>


        {/* <!-- STATISTICS --> */}
        <div className="row g-3 mb-4">
          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Zarejestrowani uczestnicy
              </div>
              <div className="display-6 fw-bold">
                3 <span className="fs-6 text-secondary">/ 10</span>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Wolne miejsca
              </div>
              <div className="display-6 fw-bold text-success">
                7
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Dostępność wydarzenia
              </div>
              <div className="mt-2">
                <span className="badge bg-success fs-6">
                  Rejestracja otwarta
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {/* <!-- REGISTRATION FORM --> */}
          
          <FormData onSubmit={addGuest}/>
          {/* <!-- GUEST LIST --> */}
          <div className="col-lg-8">

            <section className="card shadow-sm p-4">

              <div className="d-flex justify-content-between
                            align-items-center mb-3">

                <h2 className="h5 fw-bold mb-0">
                  Lista uczestników
                </h2>

                <span className="badge bg-primary">
                  3 uczestników
                </span>

              </div>


              {/* <!-- SEARCH AND FILTER --> */}
              {/* <div className="row g-2 mb-4">

                <div className="col-md-7">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Szukaj uczestnika..."
                  />
                </div>

                <div className="col-md-5">
                  <select className="form-select">
                    <option>Wszystkie bilety</option>
                    <option>Standard</option>
                    <option>Student</option>
                    <option>VIP</option>
                    <option>Premium</option>
                    <option>Speaker</option>
                  </select>
                </div>

              </div> */}


              {/* <!-- GUEST ITEMS --> */}
              <div className="list-group list-group-flush">

                {/* <!-- GUEST LIST --> */}
                <div className="col-lg-8">

                  <section className="card shadow-sm p-4">

                    <div className="d-flex justify-content-between
                            align-items-center mb-3">

                      <h2 className="h5 fw-bold mb-0">
                        Lista uczestników
                      </h2>

                      <span className="badge bg-primary">
                  3 uczestników
                </span>

                    </div>


                    {/* <!-- SEARCH AND FILTER --> */}
                    {/* <div className="row g-2 mb-4">

                <div className="col-md-7">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Szukaj uczestnika..."
                  />
                </div>

                <div className="col-md-5">
                  <select className="form-select">
                    <option>Wszystkie bilety</option>
                    <option>Standard</option>
                    <option>Student</option>
                    <option>VIP</option>
                    <option>Premium</option>
                    <option>Speaker</option>
                  </select>
                </div>

              </div> */}


                    {/* <!-- GUEST ITEMS --> */}
                    <div className="list-group list-group-flush">

                      {guests.map(guest =>
                          <GuestItem id={guest.id} name={guest.name} email={guest.email} phone={guest.phone} ticketType={guest.ticketType} key={guest.id}/>
                      )}


                    </div>


                    {/* <!-- EMPTY STATE --> */}
                    <div className="text-center text-secondary py-4 d-none">
                      Brak uczestników spełniających kryteria wyszukiwania.
                    </div>

                  </section>

                </div>

              </div>


              {/* <!-- EMPTY STATE --> */}
              <div className="text-center text-secondary py-4 d-none">
                Brak uczestników spełniających kryteria wyszukiwania.
              </div>

            </section>

          </div>

        </div>


        {/* <!-- FOOTER --> */}
        <footer className="text-center text-secondary small mt-5">
          Event Guest Manager &copy; 2026
        </footer>

      </main>
    </>
  )
}

export default App
