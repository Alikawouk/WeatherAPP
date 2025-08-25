import { ILocation } from './../../models/weather';
import { FormsModule, NgForm } from '@angular/forms';
import { NgIf, NgFor } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { WeatherService } from '../../services/weather.service';
import { ICurrentWeather } from '../../models/weather';

@Component({
  selector: 'app-weather',
  templateUrl: './weather.html',
  imports: [NgIf, FormsModule, NgFor],
})
export class WeatherComponent implements OnInit {
  location!: ILocation;
  weather!: ICurrentWeather;
  forecast: any[] = [];

  constructor(private weatherService: WeatherService) {}
  searchValue: string = '';
  ngOnInit(): void {}
  GetData() {
    this.weatherService.getWeather(this.searchValue).subscribe((data: any) => {
      this.location = data.location;
      this.weather = data.current;
      this.searchValue = '';
    });
    this.weatherService.Getweather7DaysAhead(this.searchValue).subscribe((data: any) => {
      this.forecast = data.forecast.forecastday;
      console.log(this.forecast);
      this.searchValue = '';
    });
  }
}
