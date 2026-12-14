interface PlaceholderUser {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: number;
      lng: number;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

interface DummyUser {
  accessToken?: string;
  refreshToken?: string;
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  phone: string;
}

interface DummyUsersResponse {
  users: DummyUser[];
  total: number;
}

interface DummyAddress {
  address: string;
  city: string;
  state: string;
  stateCode: string;
  postalCode: string;
  country: string;
  coordinates: { lat: number; lng: number };
}

interface DummyUserFull extends DummyUser {
  maidenName: string;
  age: number;
  birthDate: string;
  bloodGroup: string;
  height: number;
  weight: number;
  eyeColor: string;
  hair: { color: string; type: string };
  ip: string;
  macAddress: string;
  userAgent: string;
  ssn: string;
  ein: string;
  role: string;
  university: string;
  address: DummyAddress;
  company: { department: string; name: string; title: string; address: DummyAddress };
  bank: {
    cardExpire: string;
    cardNumber: string;
    cardType: string;
    currency: string;
    iban: string;
  };
  crypto: { coin: string; wallet: string; network: string };
}
