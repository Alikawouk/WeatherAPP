import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class WeatherService {
  private apiUrl = 'http://api.weatherapi.com/v1';
  private apiKey = 'e649a66beea645e3b10144700241102';

  constructor(private http: HttpClient) {}

  getWeather(city: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/current.json?key=${this.apiKey}&q=${city}`);
  }

  getLocation(city: string): Observable<any> {
    return this.http
      .get(`${this.apiUrl}/current.json?key=${this.apiKey}&q=${city}`)
      .pipe(map((data: any) => data.location));
  }
  Getweather7DaysAhead(city: string) {
    return this.http.get(`${this.apiUrl}/forecast.json?key=${this.apiKey}&q=${city}&days=7`);
  }
}
