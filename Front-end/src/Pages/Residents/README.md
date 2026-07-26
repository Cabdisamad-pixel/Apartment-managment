# Residents Module (Frontend)

## Folder structure

```
Residents/
├── Resident.jsx                  # Main page — combines table + drawer + delete modal (React Query)
├── api/
│   └── residentsApi.js           # CRUD calls: getResidents, getResidentById, createResident, updateResident, deleteResident
├── components/
│   ├── ResidentsTable.jsx        # Data table listing all residents
│   ├── ResidentFormDrawer.jsx    # Slide-out drawer (Portal + React Hook Form) for Create & Edit
│   ├── DeleteResidentModal.jsx   # Confirmation modal before delete
│   └── StatusBadge.jsx           # Small pill badge for resident status
└── README.md
```

## Muhiim — `contact` field

Backend-ka (`Resident` entity) wuxuu haystaa hal column oo la yiraahdo `contact` (String),
mana jiro `email` iyo `phone` oo kala go'an. Sidaa darteed frontend-ka:

- Form-ka wuxuu isticmaalaa hal input (`type="email"`) oo la yiraahdo **Email** UI-ga,
  laakiin state/payload-ka gudihiisa waa `contact` — isla magaca column-ka backend-ka.
- Marka la sameynaayo Create/Update, `residentsApi.js` wuxuu dirayaa:
  ```js
  { name, contact, unitId, moveInDate, status }
  ```
  taas oo si toos ah ugu dhigma `ResidentRequest` DTO-ga backend-ka.

## Dependencies loo baahan yahay

```bash
npm install axios @tanstack/react-query react-hook-form react-icons
```

## Isticmaalka

```jsx
import Resident from "./Residents/Resident";

function App() {
  return <Resident />;
}
```

Waxaa la filayaa in `QueryClientProvider` (React Query) lagu duubay App-ka guudkiisa
(root), oo si kale u socda `useQuery`/`useMutation` ma shaqeyn doonaan:

```jsx
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

<QueryClientProvider client={queryClient}>
  <App />
</QueryClientProvider>
```

## Unit ID input

Hadda `Unit ID` waa plain number input, sababtoo ah ma jirin xog ku saabsan
`/api/apartments` endpoint. Haddii aad leedahay apartment list endpoint, ku beddel
`ResidentFormDrawer.jsx` gudaheeda `<select>` oo ka soo saaraya units-ka jira
(dropdown) halkii ay ka ahaan lahayd number input.
