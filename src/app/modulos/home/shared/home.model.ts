export class Home {

    static fromJson(jsonData: any): Home
    {
        return Object.assign(new Home(), jsonData);
    }
}
