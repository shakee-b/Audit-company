var API_BASE = '/api'

// function to make api requests
async function request(endpoint, options) {
  // set default options if not provided
  if (options == null || options == undefined) {
    options = {}
  }

  // get token from local storage
  var token = localStorage.getItem('token')
  
  // set headers
  var headers = {
    'Content-Type': 'application/json'
  }
  
  // add token to headers if exists
  if (token != null && token != '') {
    headers['Authorization'] = 'Bearer ' + token
  }

  // merge headers with options
  if (options.headers != null) {
    for (var key in options.headers) {
      headers[key] = options.headers[key]
    }
  }
  options.headers = headers

  // make request
  var url = API_BASE + endpoint
  var response = await fetch(url, options)
  var data = await response.json()
  
  // check for errors
  if (response.ok == false) {
    var errorMessage = data.error
    if (errorMessage == null || errorMessage == undefined) {
      errorMessage = 'Request failed'
    }
    throw new Error(errorMessage)
  }
  
  return data
}

// public api functions
export var api = {
  // get services
  getServices: function() {
    return request('/services')
  },
  
  // get blogs
  getBlogs: function() {
    return request('/blogs')
  },
  
  // get single blog
  getBlog: function(slug) {
    return request('/blogs/' + slug)
  },
  
  // get clients
  getClients: function() {
    return request('/clients')
  },
  
  // get testimonials
  getTestimonials: function() {
    return request('/testimonials')
  },
  
  // get about content
  getAbout: function() {
    return request('/about')
  },
  
  // submit contact form
  submitContact: function(data) {
    return request('/contact', {
      method: 'POST',
      body: JSON.stringify(data)
    })
  },
  
  // admin login
  login: function(credentials) {
    return request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    })
  },
  
  // verify token
  verifyToken: function() {
    return request('/auth/verify')
  }
}

// admin api functions
export var adminApi = {
  // get all blogs
  getBlogs: function() {
    return request('/admin/blogs')
  },
  
  // create blog
  createBlog: function(data) {
    return request('/admin/blogs', {
      method: 'POST',
      body: JSON.stringify(data)
    })
  },
  
  // update blog
  updateBlog: function(id, data) {
    return request('/admin/blogs/' + id, {
      method: 'PUT',
      body: JSON.stringify(data)
    })
  },
  
  // delete blog
  deleteBlog: function(id) {
    return request('/admin/blogs/' + id, {
      method: 'DELETE'
    })
  },
  
  // get all services
  getServices: function() {
    return request('/admin/services')
  },
  
  // create service
  createService: function(data) {
    return request('/admin/services', {
      method: 'POST',
      body: JSON.stringify(data)
    })
  },
  
  // update service
  updateService: function(id, data) {
    return request('/admin/services/' + id, {
      method: 'PUT',
      body: JSON.stringify(data)
    })
  },
  
  // delete service
  deleteService: function(id) {
    return request('/admin/services/' + id, {
      method: 'DELETE'
    })
  }
}
