import people_data from '../data/people_data.json';

export class PeopleProcessing {
    getById(id: number) {
        return people_data.find((p) => p.id === id);
    }

    getAll(page = 1, limit = 50) {
        return people_data.slice((page - 1) * limit, page * limit);
    }

    getByName(name: string) {
        return people_data.filter((p) => p.first_name.toLowerCase().includes(name.toLowerCase()) || p.last_name.toLowerCase().includes(name.toLowerCase()));
    }
}
