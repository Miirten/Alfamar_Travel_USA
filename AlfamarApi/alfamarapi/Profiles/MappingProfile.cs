using AutoMapper;
using EventBookingApi.DTOs;
using EventBookingApi.Models;

namespace EventBookingApi.Profiles;

public class MappingProfile : Profile
{
    public MappingProfile()
    {
        //Tours
        CreateMap<Tour, ReadTourDto>();

        CreateMap<CreateTourDto, Tour>().ForMember(dest => dest.Id, opt => opt.Ignore());

        CreateMap<UpdateTourDto, Tour>().ForMember(dest => dest.Id, opt => opt.Ignore());

        CreateMap<ItineraryItem, ItineraryItemDto>().ReverseMap();

        CreateMap<Tour, ReadTourDto>();

        CreateMap<CreateTourDto, Tour>().ForMember(dest => dest.Id, opt => opt.Ignore());

        CreateMap<UpdateTourDto, Tour>().ForMember(dest => dest.Id, opt => opt.Ignore());

        // Customers
        CreateMap<Customer, ReadCustomerDto>();

        CreateMap<CreateCustomerDto, Customer>().ForMember(dest => dest.Id, opt => opt.Ignore());

        CreateMap<UpdateCustomerDto, Customer>().ForMember(dest => dest.Id, opt => opt.Ignore());

        // Bookings
        CreateMap<Booking, ReadBookingDto>();

        CreateMap<CreateBookingDto, Booking>().ForMember(dest => dest.Id, opt => opt.Ignore());

        CreateMap<UpdateBookingDto, Booking>().ForMember(dest => dest.Id, opt => opt.Ignore());
    }
}
